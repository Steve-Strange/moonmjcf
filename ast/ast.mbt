///|
#derive(Eq, Debug)
pub struct RawNode {
  tag : String
  attrs : Map[String, String]
  attr_spans : Map[String, @xml.SourceSpan]
  children : Array[RawNode]
  span : @xml.SourceSpan
}

///|
pub fn RawNode::get(self : RawNode, key : String) -> String? {
  self.attrs.get(key)
}

///|
pub fn RawNode::attr_span(self : RawNode, key : String) -> @xml.SourceSpan {
  self.attr_spans.get(key).unwrap_or(self.span)
}

///|
#derive(Eq, Debug)
pub struct RawDefault {
  class_name : String
  element_attrs : Map[String, Map[String, String]]
  children : Array[RawDefault]
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub struct RawMjcf {
  model_name : String
  compiler : RawNode?
  option : RawNode?
  defaults : Array[RawDefault]
  assets : Array[RawNode]
  worldbody : RawNode?
  actuators : Array[RawNode]
  tendons : Array[RawNode]
  sensors : Array[RawNode]
  equalities : Array[RawNode]
  contacts : Array[RawNode]
  keyframes : Array[RawNode]
  extra_sections : Array[RawNode]
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub suberror AstError {
  InvalidRoot(String, @xml.SourceSpan)
  IncludeNotFound(String, @xml.SourceSpan)
  IncludeCycle(String, @xml.SourceSpan)
  XmlFailure(String, @xml.SourceSpan)
}

///|
fn expand_includes(
  elem : @xml.XmlElement,
  includes : Map[String, String],
  stack : Array[String],
) -> Array[@xml.XmlElement] raise AstError {
  if elem.tag == "include" {
    let inc_file = match elem.get_attr("file") {
      Some(f) => f
      None =>
        raise IncludeNotFound("<include> missing 'file' attribute", elem.span)
    }
    for s in stack {
      if s == inc_file {
        raise IncludeCycle("cyclic <include> detected: " + inc_file, elem.span)
      }
    }
    let src = match includes.get(inc_file) {
      Some(s) => s
      None =>
        raise IncludeNotFound(
          "included file not found in VFS: " + inc_file,
          elem.span,
        )
    }
    let inc_root = @xml.parse_document(src, file=inc_file) catch {
      @xml.SyntaxError(msg, sp) => raise XmlFailure(msg, sp)
    }
    let next_stack = stack.copy()
    next_stack.push(inc_file)
    // MuJoCo <include> wraps included nodes in <mujocoinclude> (or <mujoco>)
    let expanded : Array[@xml.XmlElement] = []
    if inc_root.tag == "mujocoinclude" || inc_root.tag == "mujoco" {
      for ch in inc_root.children {
        for ex in expand_includes(ch, includes, next_stack) {
          expanded.push(ex)
        }
      }
    } else {
      for ex in expand_includes(inc_root, includes, next_stack) {
        expanded.push(ex)
      }
    }
    return expanded
  }
  let new_children : Array[@xml.XmlElement] = []
  for ch in elem.children {
    for ex in expand_includes(ch, includes, stack) {
      new_children.push(ex)
    }
  }
  [@xml.XmlElement::new(elem.tag, elem.attrs, new_children, span=elem.span)]
}

///|
fn to_raw_node(elem : @xml.XmlElement) -> RawNode {
  let attrs : Map[String, String] = Map([])
  let attr_spans : Map[String, @xml.SourceSpan] = Map([])
  for a in elem.attrs {
    attrs[a.name] = a.value
    attr_spans[a.name] = a.span
  }
  let children : Array[RawNode] = []
  for c in elem.children {
    children.push(to_raw_node(c))
  }
  { tag: elem.tag, attrs, attr_spans, children, span: elem.span, }
}

///|
fn parse_default_node(node : RawNode, is_top : Bool) -> RawDefault {
  let class_name = match node.get("class") {
    Some(c) => c
    None => if is_top { "main" } else { "" }
  }
  let element_attrs : Map[String, Map[String, String]] = Map([])
  let children : Array[RawDefault] = []
  for ch in node.children {
    if ch.tag == "default" {
      children.push(parse_default_node(ch, false))
    } else {
      // Merge repeated tag defaults in document order
      let existing = match element_attrs.get(ch.tag) {
        Some(m) => m
        None => {
          let m : Map[String, String] = Map([])
          element_attrs[ch.tag] = m
          m
        }
      }
      ch.attrs.each((k, v) => existing[k] = v)
    }
  }
  { class_name, element_attrs, children, span: node.span, }
}

///|
/// Parse an MJCF XML string (with optional virtual `<include>` file map) into a span-preserving `RawMjcf` AST.
pub fn parse_raw(
  input : String,
  file~ : String = "<memory>",
  includes~ : Map[String, String] = Map([]),
) -> RawMjcf raise AstError {
  let doc = @xml.parse_document(input, file~) catch {
    @xml.SyntaxError(msg, sp) => raise XmlFailure(msg, sp)
  }
  if doc.tag != "mujoco" {
    raise InvalidRoot(
      "expected root element <mujoco>, got <" + doc.tag + ">",
      doc.span,
    )
  }
  let expanded_list = expand_includes(doc, includes, [file])
  let root = to_raw_node(expanded_list[0])
  let model_name = root.get("model").unwrap_or("MuJoCo Model")
  let mut compiler : RawNode? = None
  let mut option : RawNode? = None
  let defaults : Array[RawDefault] = []
  let assets : Array[RawNode] = []
  let mut worldbody : RawNode? = None
  let actuators : Array[RawNode] = []
  let tendons : Array[RawNode] = []
  let sensors : Array[RawNode] = []
  let equalities : Array[RawNode] = []
  let contacts : Array[RawNode] = []
  let keyframes : Array[RawNode] = []
  let extra_sections : Array[RawNode] = []
  for ch in root.children {
    match ch.tag {
      "compiler" => compiler = Some(ch)
      "option" => option = Some(ch)
      "default" => defaults.push(parse_default_node(ch, true))
      "asset" =>
        for item in ch.children {
          assets.push(item)
        }
      "worldbody" =>
        match worldbody {
          None => worldbody = Some(ch)
          Some(prev) => {
            // Merge multiple <worldbody> blocks (common when using <include>)
            let merged = prev.children.copy()
            for item in ch.children {
              merged.push(item)
            }
            worldbody = Some({
              tag: prev.tag,
              attrs: prev.attrs,
              attr_spans: prev.attr_spans,
              children: merged,
              span: prev.span,
            })
          }
        }
      "actuator" =>
        for item in ch.children {
          actuators.push(item)
        }
      "tendon" =>
        for item in ch.children {
          tendons.push(item)
        }
      "sensor" =>
        for item in ch.children {
          sensors.push(item)
        }
      "equality" =>
        for item in ch.children {
          equalities.push(item)
        }
      "contact" =>
        for item in ch.children {
          contacts.push(item)
        }
      "keyframe" =>
        for item in ch.children {
          keyframes.push(item)
        }
      _ => extra_sections.push(ch)
    }
  }
  {
    model_name,
    compiler,
    option,
    defaults,
    assets,
    worldbody,
    actuators,
    tendons,
    sensors,
    equalities,
    contacts,
    keyframes,
    extra_sections,
    span: root.span,
  }
}
