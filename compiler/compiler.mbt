///|
#derive(Eq, Debug)
pub suberror CompileError {
  InvalidConfig(String, @xml.SourceSpan)
  InvalidAttribute(String, @xml.SourceSpan)
  InvalidTopology(String, @xml.SourceSpan)
  AstFailure(String, @xml.SourceSpan)
}

///|
priv struct DefaultTable {
  // class_name -> (element_tag -> (attr_name -> attr_value))
  classes : Map[String, Map[String, Map[String, String]]]
}

///|
fn is_orient_attr(name : String) -> Bool {
  name == "quat" ||
  name == "axisangle" ||
  name == "euler" ||
  name == "xyaxes" ||
  name == "zaxis"
}

///|
fn merge_partial_vec(parent_val : String, child_val : String) -> String {
  let p = @xml.split_ws(parent_val)
  let c = @xml.split_ws(child_val)
  if c.length() >= p.length() {
    return child_val
  }
  let merged : Array[String] = []
  for i = 0; i < p.length(); i = i + 1 {
    if i < c.length() {
      merged.push(c[i])
    } else {
      merged.push(p[i])
    }
  }
  let buf = StringBuilder()
  for i = 0; i < merged.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(' ')
    }
    buf.write_string(merged[i])
  }
  buf.to_string()
}

///|
/// Merge child attribute map over a copied parent attribute map following MuJoCo inheritance rules:
/// - Any orientation attribute in child clears all inherited orientation attributes.
/// - `fromto` in child clears inherited `pos` and orientation attributes.
/// - Partial vector attributes like `size` retain inherited trailing entries when shorter.
fn merge_attrs(
  base : Map[String, String],
  over : Map[String, String],
) -> Map[String, String] {
  let out : Map[String, String] = Map([])
  base.each((k, v) => out[k] = v)
  let mut has_new_orient = false
  let mut has_new_fromto = false
  over.each((k, _v) => {
    if is_orient_attr(k) {
      has_new_orient = true
    }
    if k == "fromto" {
      has_new_fromto = true
    }
  })
  if has_new_orient || has_new_fromto {
    out.remove("quat")
    out.remove("axisangle")
    out.remove("euler")
    out.remove("xyaxes")
    out.remove("zaxis")
  }
  if has_new_fromto {
    out.remove("pos")
  }
  over.each((k, v) => {
    if k == "size" {
      match out.get("size") {
        Some(prev) => out["size"] = merge_partial_vec(prev, v)
        None => out["size"] = v
      }
    } else {
      out[k] = v
    }
  })
  out
}

///|
fn clone_tag_map(
  src : Map[String, Map[String, String]],
) -> Map[String, Map[String, String]] {
  let out : Map[String, Map[String, String]] = Map([])
  src.each((tag, attrs) => {
    let copied : Map[String, String] = Map([])
    attrs.each((k, v) => copied[k] = v)
    out[tag] = copied
  })
  out
}

///|
fn register_default_tree(
  table : DefaultTable,
  node : @ast.RawDefault,
  parent_tags : Map[String, Map[String, String]],
) -> Unit {
  let merged = clone_tag_map(parent_tags)
  node.element_attrs.each((tag, attrs) => {
    let base = merged.get(tag).unwrap_or(Map([]))
    merged[tag] = merge_attrs(base, attrs)
  })
  if node.class_name != "" {
    table.classes[node.class_name] = merged
  }
  for child in node.children {
    register_default_tree(table, child, merged)
  }
}

///|
fn build_default_table(raw : @ast.RawMjcf) -> DefaultTable {
  let table : DefaultTable = { classes: Map([]), }
  let empty : Map[String, Map[String, String]] = Map([])
  for d in raw.defaults {
    let parent = table.classes.get("main").unwrap_or(empty)
    register_default_tree(table, d, parent)
  }
  if !table.classes.contains("main") {
    table.classes["main"] = Map([])
  }
  table
}

///|
fn DefaultTable::resolve(
  self : DefaultTable,
  class_name : String,
  tag : String,
  node : @ast.RawNode,
) -> Map[String, String] {
  let cls = match node.get("class") {
    Some(c) => c
    None => class_name
  }
  let base = match self.classes.get(cls) {
    Some(tag_map) => tag_map.get(tag).unwrap_or(Map([]))
    None =>
      match self.classes.get("main") {
        Some(tag_map) => tag_map.get(tag).unwrap_or(Map([]))
        None => Map([])
      }
  }
  merge_attrs(base, node.attrs)
}

///|
fn parse_vec3(
  s : String,
  span : @xml.SourceSpan,
  label : String,
) -> @m3.Vec3 raise CompileError {
  let vals = @xml.parse_doubles(s) catch {
    _ =>
      raise InvalidAttribute(
        "invalid float vector for " + label + ": " + s,
        span,
      )
  }
  if vals.length() != 3 {
    raise InvalidAttribute(
      label + " expects 3 numbers, got " + vals.length().to_string(),
      span,
    )
  }
  @m3.Vec3::new(vals[0], vals[1], vals[2])
}

///|
fn parse_double_attr(
  s : String,
  span : @xml.SourceSpan,
  label : String,
) -> Double raise CompileError {
  @xml.parse_double_mjcf(s) catch {
    _ => raise InvalidAttribute("invalid number for " + label + ": " + s, span)
  }
}

///|
fn parse_int_attr(
  s : String,
  span : @xml.SourceSpan,
  label : String,
) -> Int32 raise CompileError {
  let vals = @xml.parse_ints(s) catch {
    _ => raise InvalidAttribute("invalid integer for " + label + ": " + s, span)
  }
  if vals.length() != 1 {
    raise InvalidAttribute(label + " expects 1 integer", span)
  }
  vals[0]
}

///|
fn parse_bool_attr(
  s : String,
  span : @xml.SourceSpan,
  label : String,
) -> Bool raise CompileError {
  @xml.parse_bool_mjcf(s) catch {
    _ => raise InvalidAttribute("invalid boolean for " + label + ": " + s, span)
  }
}

///|
fn compile_compiler_config(
  raw : @ast.RawMjcf,
) -> @model.CompilerConfig raise CompileError {
  let d = @model.CompilerConfig::default()
  let node = match raw.compiler {
    None => return d
    Some(n) => n
  }
  match node.get("coordinate") {
    Some(coord) =>
      if coord == "global" {
        raise InvalidConfig(
          "coordinate=\"global\" was removed in modern MuJoCo (4.x); convert body/joint coordinates to coordinate=\"local\"",
          node.attr_span("coordinate"),
        )
      } else if coord != "local" {
        raise InvalidConfig(
          "invalid compiler coordinate value: " + coord,
          node.attr_span("coordinate"),
        )
      }
    None => ()
  }
  let angle = match node.get("angle") {
    None | Some("degree") => @model.Degree
    Some("radian") => @model.Radian
    Some(other) =>
      raise InvalidConfig(
        "invalid compiler angle: " + other,
        node.attr_span("angle"),
      )
  }
  let eulerseq = node.get("eulerseq").unwrap_or(d.eulerseq)
  let seq_chars = eulerseq.to_array()
  if seq_chars.length() != 3 {
    raise InvalidConfig(
      "compiler eulerseq must have 3 axes, got: " + eulerseq,
      node.attr_span("eulerseq"),
    )
  }
  for c in seq_chars {
    match c {
      'x' | 'y' | 'z' | 'X' | 'Y' | 'Z' => ()
      _ =>
        raise InvalidConfig(
          "invalid axis in compiler eulerseq: " + eulerseq,
          node.attr_span("eulerseq"),
        )
    }
  }
  let autolimits = match node.get("autolimits") {
    Some(s) => parse_bool_attr(s, node.attr_span("autolimits"), "autolimits")
    None => d.autolimits
  }
  let inertiafromgeom = match node.get("inertiafromgeom") {
    None | Some("auto") => @model.Auto
    Some("true") => @model.Always
    Some("false") => @model.Never
    Some(other) =>
      raise InvalidConfig(
        "invalid inertiafromgeom: " + other,
        node.attr_span("inertiafromgeom"),
      )
  }
  let (igr_min, igr_max) = match node.get("inertiagrouprange") {
    None => (d.inertiagrouprange_min, d.inertiagrouprange_max)
    Some(s) => {
      let vals = @xml.parse_ints(s) catch {
        _ =>
          raise InvalidConfig(
            "invalid inertiagrouprange: " + s,
            node.attr_span("inertiagrouprange"),
          )
      }
      if vals.length() != 2 {
        raise InvalidConfig(
          "inertiagrouprange expects 2 integers",
          node.attr_span("inertiagrouprange"),
        )
      }
      (vals[0], vals[1])
    }
  }
  let boundmass = match node.get("boundmass") {
    Some(s) => parse_double_attr(s, node.attr_span("boundmass"), "boundmass")
    None => d.boundmass
  }
  let boundinertia = match node.get("boundinertia") {
    Some(s) =>
      parse_double_attr(s, node.attr_span("boundinertia"), "boundinertia")
    None => d.boundinertia
  }
  let balanceinertia = match node.get("balanceinertia") {
    Some(s) =>
      parse_bool_attr(s, node.attr_span("balanceinertia"), "balanceinertia")
    None => d.balanceinertia
  }
  let meshdir = node.get("meshdir").unwrap_or("")
  let texturedir = node.get("texturedir").unwrap_or("")
  {
    angle,
    eulerseq,
    autolimits,
    inertiafromgeom,
    inertiagrouprange_min: igr_min,
    inertiagrouprange_max: igr_max,
    boundmass,
    boundinertia,
    balanceinertia,
    meshdir,
    texturedir,
  }
}

///|
fn compile_option_config(
  raw : @ast.RawMjcf,
) -> @model.OptionConfig raise CompileError {
  let d = @model.OptionConfig::default()
  let node = match raw.option {
    None => return d
    Some(n) => n
  }
  let timestep = match node.get("timestep") {
    Some(s) => parse_double_attr(s, node.attr_span("timestep"), "timestep")
    None => d.timestep
  }
  let gravity = match node.get("gravity") {
    Some(s) => parse_vec3(s, node.attr_span("gravity"), "gravity")
    None => d.gravity
  }
  let integrator = node.get("integrator").unwrap_or(d.integrator)
  { timestep, gravity, integrator, }
}

///|
/// Resolve MuJoCo's 5 orientation attributes from an attribute map (rejecting conflicting simultaneous modes
/// authored directly on the same element).
fn resolve_orientation(
  attrs : Map[String, String],
  authored : @ast.RawNode,
  cfg : @model.CompilerConfig,
) -> @m3.Quat raise CompileError {
  let mut authored_count = 0
  if authored.attrs.contains("quat") {
    authored_count = authored_count + 1
  }
  if authored.attrs.contains("axisangle") {
    authored_count = authored_count + 1
  }
  if authored.attrs.contains("euler") {
    authored_count = authored_count + 1
  }
  if authored.attrs.contains("xyaxes") {
    authored_count = authored_count + 1
  }
  if authored.attrs.contains("zaxis") {
    authored_count = authored_count + 1
  }
  if authored_count > 1 {
    raise InvalidAttribute(
      "element <" +
      authored.tag +
      "> specifies multiple conflicting orientation attributes",
      authored.span,
    )
  }
  let is_deg = cfg.angle == @model.Degree
  match attrs.get("quat") {
    Some(s) => {
      let sp = authored.attr_span("quat")
      let v = @xml.parse_doubles(s) catch {
        _ => raise InvalidAttribute("invalid quat: " + s, sp)
      }
      if v.length() != 4 {
        raise InvalidAttribute("quat expects 4 numbers (w x y z)", sp)
      }
      let q = @m3.Quat::new(v[0], v[1], v[2], v[3])
      if q.norm_sq() < 1.0e-20 {
        raise InvalidAttribute("quat cannot be zero", sp)
      }
      return q.normalize()
    }
    None => ()
  }
  match attrs.get("axisangle") {
    Some(s) => {
      let sp = authored.attr_span("axisangle")
      let v = @xml.parse_doubles(s) catch {
        _ => raise InvalidAttribute("invalid axisangle: " + s, sp)
      }
      if v.length() != 4 {
        raise InvalidAttribute(
          "axisangle expects 4 numbers (ax ay az angle)", sp,
        )
      }
      let ax = @m3.Vec3::new(v[0], v[1], v[2])
      if ax.norm_sq() < 1.0e-20 {
        raise InvalidAttribute("axisangle axis cannot be zero", sp)
      }
      let rad = if is_deg { @m3.deg_to_rad(v[3]) } else { v[3] }
      return @m3.Quat::from_axis_angle(ax, rad)
    }
    None => ()
  }
  match attrs.get("euler") {
    Some(s) => {
      let sp = authored.attr_span("euler")
      let v = parse_vec3(s, sp, "euler")
      return @m3.Quat::from_euler(v, seq=cfg.eulerseq, is_degree=is_deg) catch {
        _ => raise InvalidAttribute("failed to evaluate euler angles", sp)
      }
    }
    None => ()
  }
  match attrs.get("xyaxes") {
    Some(s) => {
      let sp = authored.attr_span("xyaxes")
      let v = @xml.parse_doubles(s) catch {
        _ => raise InvalidAttribute("invalid xyaxes: " + s, sp)
      }
      if v.length() != 6 {
        raise InvalidAttribute("xyaxes expects 6 numbers", sp)
      }
      return @m3.Quat::from_xyaxes(
        @m3.Vec3::new(v[0], v[1], v[2]),
        @m3.Vec3::new(v[3], v[4], v[5]),
      ) catch {
        _ => raise InvalidAttribute("degenerate xyaxes vectors", sp)
      }
    }
    None => ()
  }
  match attrs.get("zaxis") {
    Some(s) => {
      let sp = authored.attr_span("zaxis")
      let v = parse_vec3(s, sp, "zaxis")
      if v.norm_sq() < 1.0e-20 {
        raise InvalidAttribute("zaxis cannot be zero", sp)
      }
      return @m3.Quat::from_zaxis(v)
    }
    None => ()
  }
  @m3.Quat::identity()
}

///|
priv struct CompileState {
  cfg : @model.CompilerConfig
  defaults : DefaultTable
  bodies : Array[@model.BodyDef]
  joints : Array[@model.JointDef]
  geoms : Array[@model.GeomDef]
  sites : Array[@model.SiteDef]
  qpos0 : Array[Double]
  mut nq : Int32
  mut nv : Int32
  body_by_name : Map[String, Int32]
  joint_by_name : Map[String, Int32]
  geom_by_name : Map[String, Int32]
  site_by_name : Map[String, Int32]
}

///|
fn parse_geom_size(
  kind : @inertia.PrimitiveKind,
  raw_size : Array[Double],
  fromto_hl : Double?,
  span : @xml.SourceSpan,
) -> @m3.Vec3 raise CompileError {
  match fromto_hl {
    Some(hl) => {
      let r = if raw_size.length() >= 1 { raw_size[0] } else { 0.0 }
      match kind {
        @inertia.Capsule | @inertia.Cylinder => @m3.Vec3::new(r, hl, 0.0)
        @inertia.Box | @inertia.Ellipsoid => {
          let r2 = if raw_size.length() >= 2 { raw_size[1] } else { r }
          @m3.Vec3::new(r, r2, hl)
        }
        _ => @m3.Vec3::new(r, hl, 0.0)
      }
    }
    None =>
      match kind {
        @inertia.Sphere => {
          if raw_size.length() < 1 {
            raise InvalidAttribute("sphere geom requires size", span)
          }
          @m3.Vec3::new(raw_size[0], 0.0, 0.0)
        }
        @inertia.Capsule | @inertia.Cylinder => {
          if raw_size.length() < 2 {
            raise InvalidAttribute(
              "capsule/cylinder geom without fromto requires 2 size values (radius, half-length)",
              span,
            )
          }
          @m3.Vec3::new(raw_size[0], raw_size[1], 0.0)
        }
        @inertia.Box | @inertia.Ellipsoid => {
          if raw_size.length() < 3 {
            raise InvalidAttribute(
              "box/ellipsoid geom without fromto requires 3 size values", span,
            )
          }
          @m3.Vec3::new(raw_size[0], raw_size[1], raw_size[2])
        }
        @inertia.Plane => {
          let sx = if raw_size.length() >= 1 { raw_size[0] } else { 0.0 }
          let sy = if raw_size.length() >= 2 { raw_size[1] } else { 0.0 }
          let sz = if raw_size.length() >= 3 { raw_size[2] } else { 0.0 }
          @m3.Vec3::new(sx, sy, sz)
        }
        @inertia.Mesh | @inertia.Hfield => {
          let sx = if raw_size.length() >= 1 { raw_size[0] } else { 0.0 }
          let sy = if raw_size.length() >= 2 { raw_size[1] } else { 0.0 }
          let sz = if raw_size.length() >= 3 { raw_size[2] } else { 0.0 }
          @m3.Vec3::new(sx, sy, sz)
        }
      }
  }
}

///|
fn CompileState::compile_geom(
  self : CompileState,
  node : @ast.RawNode,
  body_id : Int32,
  active_class : String,
  frame_tf : @m3.Transform,
) -> @model.GeomDef raise CompileError {
  let attrs = self.defaults.resolve(active_class, "geom", node)
  let type_str = attrs.get("type").unwrap_or("sphere")
  let kind = @inertia.PrimitiveKind::parse(type_str) catch {
    _ => raise InvalidAttribute("unknown geom type: " + type_str, node.span)
  }
  let raw_size : Array[Double] = match attrs.get("size") {
    Some(s) =>
      @xml.parse_doubles(s) catch {
        _ =>
          raise InvalidAttribute(
            "invalid geom size: " + s,
            node.attr_span("size"),
          )
      }
    None => []
  }
  let (local_pos, local_quat, fromto_hl) = match attrs.get("fromto") {
    Some(ft_s) => {
      let sp = node.attr_span("fromto")
      let vals = @xml.parse_doubles(ft_s) catch {
        _ => raise InvalidAttribute("invalid fromto: " + ft_s, sp)
      }
      if vals.length() != 6 {
        raise InvalidAttribute("fromto expects 6 numbers", sp)
      }
      let (mid, q, hl) = @m3.fromto_pose(
        @m3.Vec3::new(vals[0], vals[1], vals[2]),
        @m3.Vec3::new(vals[3], vals[4], vals[5]),
      ) catch {
        _ => raise InvalidAttribute("fromto endpoints cannot coincide", sp)
      }
      (mid, q, Some(hl))
    }
    None => {
      let pos = match attrs.get("pos") {
        Some(s) => parse_vec3(s, node.attr_span("pos"), "geom pos")
        None => @m3.Vec3::zero()
      }
      let quat = resolve_orientation(attrs, node, self.cfg)
      (pos, quat, None)
    }
  }
  let size = parse_geom_size(kind, raw_size, fromto_hl, node.span)
  let tf = frame_tf.compose(@m3.Transform::new(local_pos, local_quat))
  let density = match attrs.get("density") {
    Some(s) => parse_double_attr(s, node.attr_span("density"), "density")
    None => 1000.0
  }
  let explicit_mass : Double? = match attrs.get("mass") {
    Some(s) => Some(parse_double_attr(s, node.attr_span("mass"), "mass"))
    None => None
  }
  let group = match attrs.get("group") {
    Some(s) => parse_int_attr(s, node.attr_span("group"), "group")
    None => 0
  }
  let contype = match attrs.get("contype") {
    Some(s) => parse_int_attr(s, node.attr_span("contype"), "contype")
    None => 1
  }
  let conaffinity = match attrs.get("conaffinity") {
    Some(s) => parse_int_attr(s, node.attr_span("conaffinity"), "conaffinity")
    None => 1
  }
  let rgba : Array[Double] = match attrs.get("rgba") {
    Some(s) => @xml.parse_doubles(s) catch { _ => [0.5, 0.5, 0.5, 1.0] }
    None => [0.5, 0.5, 0.5, 1.0]
  }
  let id = self.geoms.length()
  let name = attrs.get("name").unwrap_or("")
  let geom : @model.GeomDef = {
    id,
    name,
    body_id,
    kind,
    pos: tf.pos,
    quat: tf.quat,
    size,
    density,
    mass: explicit_mass,
    group,
    contype,
    conaffinity,
    mesh_name: attrs.get("mesh").unwrap_or(""),
    material_name: attrs.get("material").unwrap_or(""),
    rgba,
    span: node.span,
  }
  self.geoms.push(geom)
  if name != "" {
    self.geom_by_name[name] = id
  }
  geom
}

///|
fn CompileState::compile_site(
  self : CompileState,
  node : @ast.RawNode,
  body_id : Int32,
  active_class : String,
  frame_tf : @m3.Transform,
) -> Unit raise CompileError {
  let attrs = self.defaults.resolve(active_class, "site", node)
  let type_str = attrs.get("type").unwrap_or("sphere")
  let kind = @inertia.PrimitiveKind::parse(type_str) catch {
    _ => @inertia.Sphere
  }
  let raw_size : Array[Double] = match attrs.get("size") {
    Some(s) => @xml.parse_doubles(s) catch { _ => [0.005] }
    None => [0.005]
  }
  let (local_pos, local_quat, fromto_hl) = match attrs.get("fromto") {
    Some(ft_s) => {
      let vals = @xml.parse_doubles(ft_s) catch {
        _ => raise InvalidAttribute("invalid site fromto: " + ft_s, node.span)
      }
      if vals.length() != 6 {
        raise InvalidAttribute("site fromto expects 6 numbers", node.span)
      }
      let (mid, q, hl) = @m3.fromto_pose(
        @m3.Vec3::new(vals[0], vals[1], vals[2]),
        @m3.Vec3::new(vals[3], vals[4], vals[5]),
      ) catch {
        _ => raise InvalidAttribute("site fromto endpoints coincide", node.span)
      }
      (mid, q, Some(hl))
    }
    None => {
      let pos = match attrs.get("pos") {
        Some(s) => parse_vec3(s, node.attr_span("pos"), "site pos")
        None => @m3.Vec3::zero()
      }
      let quat = resolve_orientation(attrs, node, self.cfg)
      (pos, quat, None)
    }
  }
  let sx = if raw_size.length() >= 1 { raw_size[0] } else { 0.005 }
  let sy = match fromto_hl {
    Some(hl) => hl
    None => if raw_size.length() >= 2 { raw_size[1] } else { sx }
  }
  let sz = if raw_size.length() >= 3 { raw_size[2] } else { sx }
  let tf = frame_tf.compose(@m3.Transform::new(local_pos, local_quat))
  let group = match attrs.get("group") {
    Some(s) => parse_int_attr(s, node.attr_span("group"), "site group")
    None => 0
  }
  let id = self.sites.length()
  let name = attrs.get("name").unwrap_or("")
  let site : @model.SiteDef = {
    id,
    name,
    body_id,
    kind,
    pos: tf.pos,
    quat: tf.quat,
    size: @m3.Vec3::new(sx, sy, sz),
    group,
    span: node.span,
  }
  self.sites.push(site)
  if name != "" {
    self.site_by_name[name] = id
  }
}

///|
fn CompileState::compile_joint(
  self : CompileState,
  node : @ast.RawNode,
  body_id : Int32,
  body_parent_id : Int32,
  body_pos : @m3.Vec3,
  body_quat : @m3.Quat,
  active_class : String,
  frame_tf : @m3.Transform,
  is_freejoint_tag : Bool,
) -> Unit raise CompileError {
  // CRITICAL MuJoCo rule: <freejoint/> bypasses ordinary <joint> defaults!
  let attrs = if is_freejoint_tag {
    node.attrs
  } else {
    self.defaults.resolve(active_class, "joint", node)
  }
  let jtype = if is_freejoint_tag {
    @model.Free
  } else {
    match attrs.get("type").unwrap_or("hinge") {
      "free" => @model.Free
      "ball" => @model.Ball
      "slide" => @model.Slide
      "hinge" => @model.Hinge
      other => raise InvalidAttribute("unknown joint type: " + other, node.span)
    }
  }
  if jtype == @model.Free && body_parent_id != 0 {
    raise InvalidTopology(
      "free joint must be on a direct child of <worldbody>",
      node.span,
    )
  }
  let is_deg = self.cfg.angle == @model.Degree
  let raw_pos = match attrs.get("pos") {
    Some(s) => parse_vec3(s, node.attr_span("pos"), "joint pos")
    None => @m3.Vec3::zero()
  }
  let raw_axis = match attrs.get("axis") {
    Some(s) => parse_vec3(s, node.attr_span("axis"), "joint axis")
    None => @m3.Vec3::unit_z()
  }
  let axis_n = raw_axis.norm()
  if jtype != @model.Free && jtype != @model.Ball && axis_n < 1.0e-12 {
    raise InvalidAttribute("joint axis cannot be zero", node.attr_span("axis"))
  }
  let pos = frame_tf.apply_point(raw_pos)
  let axis = frame_tf.apply_dir(
    if axis_n < 1.0e-12 {
      @m3.Vec3::unit_z()
    } else {
      raw_axis.scale(1.0 / axis_n)
    },
  )
  let (has_range, rmin_raw, rmax_raw) = match attrs.get("range") {
    Some(s) => {
      let sp = node.attr_span("range")
      let vals = @xml.parse_doubles(s) catch {
        _ => raise InvalidAttribute("invalid joint range: " + s, sp)
      }
      if vals.length() != 2 {
        raise InvalidAttribute("joint range expects 2 numbers", sp)
      }
      (true, vals[0], vals[1])
    }
    None => (false, 0.0, 0.0)
  }
  let limited = if jtype == @model.Free {
    false
  } else {
    match attrs.get("limited") {
      Some("auto") => has_range && rmin_raw < rmax_raw
      Some(s) => parse_bool_attr(s, node.attr_span("limited"), "limited")
      None => self.cfg.autolimits && has_range && rmin_raw < rmax_raw
    }
  }
  let angular = jtype == @model.Hinge || jtype == @model.Ball
  let range_min = if angular && is_deg {
    @m3.deg_to_rad(rmin_raw)
  } else {
    rmin_raw
  }
  let range_max = if angular && is_deg {
    @m3.deg_to_rad(rmax_raw)
  } else {
    rmax_raw
  }
  let ref_raw = match attrs.get("ref") {
    Some(s) => parse_double_attr(s, node.attr_span("ref"), "ref")
    None => 0.0
  }
  let ref_val = if jtype == @model.Hinge && is_deg {
    @m3.deg_to_rad(ref_raw)
  } else {
    ref_raw
  }
  let springref_raw = match attrs.get("springref") {
    Some(s) => parse_double_attr(s, node.attr_span("springref"), "springref")
    None => ref_raw
  }
  let springref = if jtype == @model.Hinge && is_deg {
    @m3.deg_to_rad(springref_raw)
  } else {
    springref_raw
  }
  let damping = match attrs.get("damping") {
    Some(s) => parse_double_attr(s, node.attr_span("damping"), "damping")
    None => 0.0
  }
  let stiffness = match attrs.get("stiffness") {
    Some(s) => parse_double_attr(s, node.attr_span("stiffness"), "stiffness")
    None => 0.0
  }
  let armature = match attrs.get("armature") {
    Some(s) => parse_double_attr(s, node.attr_span("armature"), "armature")
    None => 0.0
  }
  let id = self.joints.length()
  let qpos_adr = self.nq
  let dof_adr = self.nv
  self.nq = self.nq + jtype.nq()
  self.nv = self.nv + jtype.nv()
  match jtype {
    @model.Free => {
      self.qpos0.push(body_pos.x)
      self.qpos0.push(body_pos.y)
      self.qpos0.push(body_pos.z)
      self.qpos0.push(body_quat.w)
      self.qpos0.push(body_quat.x)
      self.qpos0.push(body_quat.y)
      self.qpos0.push(body_quat.z)
    }
    @model.Ball => {
      self.qpos0.push(1.0)
      self.qpos0.push(0.0)
      self.qpos0.push(0.0)
      self.qpos0.push(0.0)
    }
    @model.Hinge | @model.Slide => self.qpos0.push(ref_val)
  }
  let name = attrs.get("name").unwrap_or("")
  let jdef : @model.JointDef = {
    id,
    name,
    body_id,
    joint_type: jtype,
    qpos_adr,
    dof_adr,
    pos,
    axis,
    limited,
    range_min,
    range_max,
    ref_val,
    springref,
    damping,
    stiffness,
    armature,
    span: node.span,
  }
  self.joints.push(jdef)
  if name != "" {
    self.joint_by_name[name] = id
  }
}

///|
fn parse_explicit_inertial(
  node : @ast.RawNode,
  cfg : @model.CompilerConfig,
) -> (Double, @m3.Vec3, @m3.Quat, @m3.Vec3) raise CompileError {
  let mass = match node.get("mass") {
    Some(s) => parse_double_attr(s, node.attr_span("mass"), "inertial mass")
    None => raise InvalidAttribute("<inertial> missing 'mass'", node.span)
  }
  let pos = match node.get("pos") {
    Some(s) => parse_vec3(s, node.attr_span("pos"), "inertial pos")
    None => @m3.Vec3::zero()
  }
  match node.get("fullinertia") {
    Some(fi_s) => {
      let sp = node.attr_span("fullinertia")
      let v = @xml.parse_doubles(fi_s) catch {
        _ => raise InvalidAttribute("invalid fullinertia: " + fi_s, sp)
      }
      if v.length() != 6 {
        raise InvalidAttribute("fullinertia expects 6 numbers", sp)
      }
      let sym = @m3.Mat3::from_symmetric(v[0], v[1], v[2], v[3], v[4], v[5])
      let eig = @m3.jacobi_eigen_sym3(sym)
      let (m2, d2) = @inertia.apply_inertia_bounds(
        mass,
        eig.values,
        cfg.boundmass,
        cfg.boundinertia,
        cfg.balanceinertia,
      )
      (m2, pos, eig.quat, d2)
    }
    None => {
      let quat = resolve_orientation(node.attrs, node, cfg)
      let diag = match node.get("diaginertia") {
        Some(ds) => parse_vec3(ds, node.attr_span("diaginertia"), "diaginertia")
        None => @m3.Vec3::zero()
      }
      let (m2, d2) = @inertia.apply_inertia_bounds(
        mass,
        diag,
        cfg.boundmass,
        cfg.boundinertia,
        cfg.balanceinertia,
      )
      (m2, pos, quat, d2)
    }
  }
}

///|
fn CompileState::collect_body_contents(
  self : CompileState,
  children : Array[@ast.RawNode],
  body_id : Int32,
  parent_id : Int32,
  body_pos : @m3.Vec3,
  body_quat : @m3.Quat,
  active_class : String,
  frame_tf : @m3.Transform,
  body_geoms : Array[@model.GeomDef],
  explicit_inertial : Ref[@ast.RawNode?],
  sub_bodies : Array[(@ast.RawNode, String, @m3.Transform)],
) -> Unit raise CompileError {
  for ch in children {
    match ch.tag {
      "frame" => {
        let f_pos = match ch.get("pos") {
          Some(s) => parse_vec3(s, ch.attr_span("pos"), "frame pos")
          None => @m3.Vec3::zero()
        }
        let f_quat = resolve_orientation(ch.attrs, ch, self.cfg)
        let next_tf = frame_tf.compose(@m3.Transform::new(f_pos, f_quat))
        let next_cls = ch.get("childclass").unwrap_or(active_class)
        self.collect_body_contents(
          ch.children,
          body_id,
          parent_id,
          body_pos,
          body_quat,
          next_cls,
          next_tf,
          body_geoms,
          explicit_inertial,
          sub_bodies,
        )
      }
      "joint" =>
        self.compile_joint(
          ch, body_id, parent_id, body_pos, body_quat, active_class, frame_tf, false,
        )
      "freejoint" =>
        self.compile_joint(
          ch, body_id, parent_id, body_pos, body_quat, active_class, frame_tf, true,
        )
      "geom" => {
        let g = self.compile_geom(ch, body_id, active_class, frame_tf)
        body_geoms.push(g)
      }
      "site" => self.compile_site(ch, body_id, active_class, frame_tf)
      "inertial" => explicit_inertial.val = Some(ch)
      "body" => sub_bodies.push((ch, active_class, frame_tf))
      _ => ()
    }
  }
}

///|
fn CompileState::compile_body(
  self : CompileState,
  node : @ast.RawNode,
  parent_id : Int32,
  inherited_class : String,
  frame_tf : @m3.Transform,
) -> Unit raise CompileError {
  let body_id = self.bodies.length()
  let active_class = node.get("childclass").unwrap_or(inherited_class)
  let local_pos = match node.get("pos") {
    Some(s) => parse_vec3(s, node.attr_span("pos"), "body pos")
    None => @m3.Vec3::zero()
  }
  let local_quat = resolve_orientation(node.attrs, node, self.cfg)
  let tf = frame_tf.compose(@m3.Transform::new(local_pos, local_quat))
  let name = node.get("name").unwrap_or("")
  let jnt_start = self.joints.length()
  let dof_start = self.nv
  // Reserve placeholder slot in depth-first pre-order (matches MuJoCo body indexing)
  self.bodies.push({
    id: body_id,
    name,
    parent_id,
    pos: tf.pos,
    quat: tf.quat,
    mass: 0.0,
    ipos: @m3.Vec3::zero(),
    iquat: @m3.Quat::identity(),
    inertia: @m3.Vec3::zero(),
    jnt_start,
    jnt_num: 0,
    dof_start,
    dof_num: 0,
    span: node.span,
  })
  if name != "" {
    self.body_by_name[name] = body_id
  }
  let body_geoms : Array[@model.GeomDef] = []
  let explicit_inertial : Ref[@ast.RawNode?] = { val: None, }
  let sub_bodies : Array[(@ast.RawNode, String, @m3.Transform)] = []
  self.collect_body_contents(
    node.children,
    body_id,
    parent_id,
    tf.pos,
    tf.quat,
    active_class,
    @m3.Transform::identity(),
    body_geoms,
    explicit_inertial,
    sub_bodies,
  )
  let jnt_num = self.joints.length() - jnt_start
  let dof_num = self.nv - dof_start
  // Validate freejoint exclusivity
  for ji = jnt_start; ji < jnt_start + jnt_num; ji = ji + 1 {
    if self.joints[ji].joint_type == @model.Free && jnt_num > 1 {
      raise InvalidTopology(
        "body with free joint cannot have additional joints",
        self.joints[ji].span,
      )
    }
  }
  // Compute body mass / ipos / iquat / principal inertia respecting inertiafromgeom & inertiagrouprange
  let use_geom_inertia = match self.cfg.inertiafromgeom {
    @model.Always => true
    @model.Never => false
    @model.Auto => explicit_inertial.val is None
  }
  let (mass, ipos, iquat, diag) = if !use_geom_inertia {
    match explicit_inertial.val {
      Some(inode) => parse_explicit_inertial(inode, self.cfg)
      None => (0.0, @m3.Vec3::zero(), @m3.Quat::identity(), @m3.Vec3::zero())
    }
  } else {
    let parts : Array[@m3.BodyMassProps] = []
    for g in body_geoms {
      if g.group >= self.cfg.inertiagrouprange_min &&
        g.group <= self.cfg.inertiagrouprange_max {
        let p = @inertia.geom_mass_props(
          g.kind,
          g.pos,
          g.quat,
          g.size,
          g.density,
          g.mass,
        )
        if p.mass > 0.0 {
          parts.push(p)
        }
      }
    }
    let combined = @m3.combine_mass_props(parts)
    if combined.mass > 0.0 {
      let (m0, ip0, iq0, d0) = @m3.to_principal_inertia(combined)
      let (m1, d1) = @inertia.apply_inertia_bounds(
        m0,
        d0,
        self.cfg.boundmass,
        self.cfg.boundinertia,
        self.cfg.balanceinertia,
      )
      (m1, ip0, iq0, d1)
    } else {
      match explicit_inertial.val {
        Some(inode) => parse_explicit_inertial(inode, self.cfg)
        None => (0.0, @m3.Vec3::zero(), @m3.Quat::identity(), @m3.Vec3::zero())
      }
    }
  }
  self.bodies[body_id] = {
    id: body_id,
    name,
    parent_id,
    pos: tf.pos,
    quat: tf.quat,
    mass,
    ipos,
    iquat,
    inertia: diag,
    jnt_start,
    jnt_num,
    dof_start,
    dof_num,
    span: node.span,
  }
  for item in sub_bodies {
    let (child_node, child_cls, child_tf) = item
    self.compile_body(child_node, body_id, child_cls, child_tf)
  }
}

///|
fn compile_actuators(
  raw : @ast.RawMjcf,
  defaults : DefaultTable,
  cfg : @model.CompilerConfig,
) -> Array[@model.ActuatorDef] {
  let out : Array[@model.ActuatorDef] = []
  for node in raw.actuators {
    let attrs = defaults.resolve("main", node.tag, node)
    let (target_type, target_name) = match attrs.get("joint") {
      Some(j) => ("joint", j)
      None =>
        match attrs.get("tendon") {
          Some(t) => ("tendon", t)
          None =>
            match attrs.get("site") {
              Some(s) => ("site", s)
              None =>
                match attrs.get("body") {
                  Some(b) => ("body", b)
                  None => ("", "")
                }
            }
        }
    }
    let gear : Array[Double] = match attrs.get("gear") {
      Some(s) => @xml.parse_doubles(s) catch { _ => [1.0] }
      None => [1.0]
    }
    let (has_cr, cmin, cmax) = match attrs.get("ctrlrange") {
      Some(s) => {
        let v = @xml.parse_doubles(s) catch { _ => [] }
        if v.length() == 2 {
          (true, v[0], v[1])
        } else {
          (false, 0.0, 0.0)
        }
      }
      None => (false, 0.0, 0.0)
    }
    let ctrl_limited = match attrs.get("ctrllimited") {
      Some("true") => true
      Some("false") => false
      _ => cfg.autolimits && has_cr && cmin < cmax
    }
    let (has_fr, fmin, fmax) = match attrs.get("forcerange") {
      Some(s) => {
        let v = @xml.parse_doubles(s) catch { _ => [] }
        if v.length() == 2 {
          (true, v[0], v[1])
        } else {
          (false, 0.0, 0.0)
        }
      }
      None => (false, 0.0, 0.0)
    }
    let force_limited = match attrs.get("forcelimited") {
      Some("true") => true
      Some("false") => false
      _ => cfg.autolimits && has_fr && fmin < fmax
    }
    let extra_attrs : Map[String, String] = Map([])
    let preserve_keys = [
      "cranksite", "slidersite", "cranklength", "jointinparent", "kp", "kv", "dyntype",
      "gaintype", "biastype", "dynprm", "gainprm", "biasprm", "lengthrange", "force",
      "scale", "range", "timeconst",
    ]
    for pk in preserve_keys {
      match attrs.get(pk) {
        Some(pv) => extra_attrs[pk] = pv
        None => ()
      }
    }
    out.push({
      id: out.length(),
      name: attrs.get("name").unwrap_or(""),
      kind: node.tag,
      target_type,
      target_name,
      gear,
      ctrl_limited,
      ctrl_min: cmin,
      ctrl_max: cmax,
      force_limited,
      force_min: fmin,
      force_max: fmax,
      extra_attrs,
      span: node.span,
    })
  }
  out
}

///|
fn compile_tendons(
  raw : @ast.RawMjcf,
  defaults : DefaultTable,
  cfg : @model.CompilerConfig,
) -> Array[@model.TendonDef] {
  let out : Array[@model.TendonDef] = []
  for node in raw.tendons {
    let attrs = defaults.resolve("main", "tendon", node)
    let terms : Array[@model.TendonTerm] = []
    for ch in node.children {
      if ch.tag == "joint" {
        let coef = match ch.get("coef") {
          Some(s) => @xml.parse_double_mjcf(s) catch { _ => 1.0 }
          None => 1.0
        }
        terms.push({
          kind: "joint",
          target_name: ch.get("joint").unwrap_or(""),
          coef,
          sidesite: "",
        })
      } else if ch.tag == "site" {
        terms.push({
          kind: "site",
          target_name: ch.get("site").unwrap_or(""),
          coef: 1.0,
          sidesite: "",
        })
      } else if ch.tag == "geom" {
        terms.push({
          kind: "geom",
          target_name: ch.get("geom").unwrap_or(""),
          coef: 1.0,
          sidesite: ch.get("sidesite").unwrap_or(""),
        })
      }
    }
    let (has_r, rmin, rmax) = match attrs.get("range") {
      Some(s) => {
        let v = @xml.parse_doubles(s) catch { _ => [] }
        if v.length() == 2 {
          (true, v[0], v[1])
        } else {
          (false, 0.0, 0.0)
        }
      }
      None => (false, 0.0, 0.0)
    }
    let limited = match attrs.get("limited") {
      Some("true") => true
      Some("false") => false
      _ => cfg.autolimits && has_r && rmin < rmax
    }
    out.push({
      id: out.length(),
      name: attrs.get("name").unwrap_or(""),
      kind: node.tag,
      terms,
      limited,
      range_min: rmin,
      range_max: rmax,
      span: node.span,
    })
  }
  out
}

///|
fn compile_sensors(raw : @ast.RawMjcf) -> Array[@model.SensorDef] {
  let out : Array[@model.SensorDef] = []
  let target_keys = [
    "joint", "site", "geom", "body", "tendon", "actuator", "objname",
  ]
  for node in raw.sensors {
    let mut t_attr = ""
    let mut t_name = ""
    for k in target_keys {
      match node.get(k) {
        Some(v) => {
          t_attr = k
          t_name = v
          break
        }
        None => ()
      }
    }
    out.push({
      id: out.length(),
      name: node.get("name").unwrap_or(""),
      kind: node.tag,
      target_attr: t_attr,
      target_name: t_name,
      span: node.span,
    })
  }
  out
}

///|
fn compile_equalities(raw : @ast.RawMjcf) -> Array[@model.EqualityDef] {
  let out : Array[@model.EqualityDef] = []
  for node in raw.equalities {
    out.push({
      id: out.length(),
      name: node.get("name").unwrap_or(""),
      kind: node.tag,
      attrs: node.attrs,
      span: node.span,
    })
  }
  out
}

///|
fn compile_keyframes(raw : @ast.RawMjcf) -> Array[@model.KeyframeDef] {
  let out : Array[@model.KeyframeDef] = []
  for node in raw.keyframes {
    if node.tag != "key" {
      continue
    }
    let time = match node.get("time") {
      Some(s) => @xml.parse_double_mjcf(s) catch { _ => 0.0 }
      None => 0.0
    }
    let qpos = match node.get("qpos") {
      Some(s) => @xml.parse_doubles(s) catch { _ => [] }
      None => []
    }
    let qvel = match node.get("qvel") {
      Some(s) => @xml.parse_doubles(s) catch { _ => [] }
      None => []
    }
    let ctrl = match node.get("ctrl") {
      Some(s) => @xml.parse_doubles(s) catch { _ => [] }
      None => []
    }
    out.push({
      id: out.length(),
      name: node.get("name").unwrap_or(""),
      time,
      qpos,
      qvel,
      ctrl,
      span: node.span,
    })
  }
  out
}

///|
/// Compile a `RawMjcf` AST into an immutable `MjModel` matching MuJoCo 4.2.0 compilation semantics.
pub fn compile_raw(raw : @ast.RawMjcf) -> @model.MjModel raise CompileError {
  let cfg = compile_compiler_config(raw)
  let option = compile_option_config(raw)
  let defaults = build_default_table(raw)
  let world_body : @model.BodyDef = {
    id: 0,
    name: "world",
    parent_id: 0,
    pos: @m3.Vec3::zero(),
    quat: @m3.Quat::identity(),
    mass: 0.0,
    ipos: @m3.Vec3::zero(),
    iquat: @m3.Quat::identity(),
    inertia: @m3.Vec3::zero(),
    jnt_start: 0,
    jnt_num: 0,
    dof_start: 0,
    dof_num: 0,
    span: raw.span,
  }
  let state : CompileState = {
    cfg,
    defaults,
    bodies: [world_body],
    joints: [],
    geoms: [],
    sites: [],
    qpos0: [],
    nq: 0,
    nv: 0,
    body_by_name: Map([("world", 0)]),
    joint_by_name: Map([]),
    geom_by_name: Map([]),
    site_by_name: Map([]),
  }
  match raw.worldbody {
    Some(wb) => {
      let wb_geoms : Array[@model.GeomDef] = []
      let wb_inert : Ref[@ast.RawNode?] = { val: None, }
      let top_bodies : Array[(@ast.RawNode, String, @m3.Transform)] = []
      state.collect_body_contents(
        wb.children,
        0,
        0,
        @m3.Vec3::zero(),
        @m3.Quat::identity(),
        "main",
        @m3.Transform::identity(),
        wb_geoms,
        wb_inert,
        top_bodies,
      )
      for item in top_bodies {
        let (bnode, cls, tf) = item
        state.compile_body(bnode, 0, cls, tf)
      }
    }
    None => ()
  }
  let actuators = compile_actuators(raw, defaults, cfg)
  let tendons = compile_tendons(raw, defaults, cfg)
  let sensors = compile_sensors(raw)
  let equalities = compile_equalities(raw)
  let keyframes = compile_keyframes(raw)
  {
    name: raw.model_name,
    compiler: cfg,
    option,
    bodies: state.bodies,
    joints: state.joints,
    geoms: state.geoms,
    sites: state.sites,
    actuators,
    tendons,
    sensors,
    equalities,
    keyframes,
    nq: state.nq,
    nv: state.nv,
    qpos0: state.qpos0,
    body_by_name: state.body_by_name,
    joint_by_name: state.joint_by_name,
    geom_by_name: state.geom_by_name,
    site_by_name: state.site_by_name,
  }
}

///|
/// Convenience entry point: parse XML (with optional `<include>` VFS) and compile directly to `MjModel`.
pub fn compile_xml(
  input : String,
  file~ : String = "<memory>",
  includes~ : Map[String, String] = Map([]),
) -> @model.MjModel raise CompileError {
  let raw = @ast.parse_raw(input, file~, includes~) catch {
    @ast.InvalidRoot(m, sp) => raise AstFailure(m, sp)
    @ast.IncludeNotFound(m, sp) => raise AstFailure(m, sp)
    @ast.IncludeCycle(m, sp) => raise AstFailure(m, sp)
    @ast.XmlFailure(m, sp) => raise AstFailure(m, sp)
  }
  compile_raw(raw)
}
