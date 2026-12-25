///|
#derive(Eq, Debug)
pub struct SourceSpan {
  file : String
  line : Int32
  col : Int32
}

///|
pub fn SourceSpan::new(file : String, line : Int32, col : Int32) -> SourceSpan {
  { file, line, col, }
}

///|
pub fn SourceSpan::unknown() -> SourceSpan {
  { file: "<memory>", line: 1, col: 1, }
}

///|
pub fn SourceSpan::format(self : SourceSpan) -> String {
  self.file + ":" + self.line.to_string() + ":" + self.col.to_string()
}

///|
#derive(Eq, Debug)
pub(all) struct XmlAttr {
  name : String
  value : String
  span : SourceSpan
}

///|
#derive(Eq, Debug)
pub struct XmlElement {
  tag : String
  attrs : Array[XmlAttr]
  children : Array[XmlElement]
  span : SourceSpan
}

///|
pub fn XmlElement::new(
  tag : String,
  attrs : Array[XmlAttr],
  children : Array[XmlElement],
  span~ : SourceSpan = SourceSpan::unknown(),
) -> XmlElement {
  { tag, attrs, children, span, }
}

///|
pub fn XmlElement::get_attr(self : XmlElement, name : String) -> String? {
  for a in self.attrs {
    if a.name == name {
      return Some(a.value)
    }
  }
  None
}

///|
pub fn XmlElement::attr_span(self : XmlElement, name : String) -> SourceSpan {
  for a in self.attrs {
    if a.name == name {
      return a.span
    }
  }
  self.span
}

///|
pub fn XmlElement::attr_map(self : XmlElement) -> Map[String, String] {
  let m : Map[String, String] = Map([])
  for a in self.attrs {
    m[a.name] = a.value
  }
  m
}

///|
pub fn XmlElement::children_by_tag(
  self : XmlElement,
  tag : String,
) -> Array[XmlElement] {
  let out : Array[XmlElement] = []
  for c in self.children {
    if c.tag == tag {
      out.push(c)
    }
  }
  out
}

///|
#derive(Eq, Debug)
pub suberror XmlError {
  SyntaxError(String, SourceSpan)
}

///|
priv struct Parser {
  file : String
  chars : Array[Char]
  mut pos : Int32
  mut line : Int32
  mut col : Int32
}

///|
fn Parser::span(self : Parser) -> SourceSpan {
  { file: self.file, line: self.line, col: self.col, }
}

///|
fn Parser::eof(self : Parser) -> Bool {
  self.pos >= self.chars.length()
}

///|
fn Parser::peek(self : Parser) -> Char? {
  if self.pos < self.chars.length() {
    Some(self.chars[self.pos])
  } else {
    None
  }
}

///|
fn Parser::advance(self : Parser) -> Char? {
  if self.pos >= self.chars.length() {
    return None
  }
  let ch = self.chars[self.pos]
  self.pos = self.pos + 1
  if ch == '\n' {
    self.line = self.line + 1
    self.col = 1
  } else {
    self.col = self.col + 1
  }
  Some(ch)
}

///|
fn Parser::starts_with(self : Parser, s : String) -> Bool {
  let pat = s.to_array()
  if self.pos + pat.length() > self.chars.length() {
    return false
  }
  for i = 0; i < pat.length(); i = i + 1 {
    if self.chars[self.pos + i] != pat[i] {
      return false
    }
  }
  true
}

///|
fn is_ws(c : Char) -> Bool {
  c == ' ' || c == '\t' || c == '\n' || c == '\r'
}

///|
fn is_name_start(c : Char) -> Bool {
  (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || c == '_' || c == ':'
}

///|
fn is_name_char(c : Char) -> Bool {
  is_name_start(c) || (c >= '0' && c <= '9') || c == '-' || c == '.'
}

///|
fn Parser::skip_ws(self : Parser) -> Unit {
  while true {
    match self.peek() {
      Some(c) if is_ws(c) => ignore(self.advance())
      _ => break
    }
  }
}

///|
fn Parser::skip_misc(self : Parser) -> Unit raise XmlError {
  while true {
    self.skip_ws()
    if self.starts_with("<!--") {
      let start_span = self.span()
      for _i = 0; _i < 4; _i = _i + 1 {
        ignore(self.advance())
      }
      let mut closed = false
      while !self.eof() {
        if self.starts_with("-->") {
          for _i = 0; _i < 3; _i = _i + 1 {
            ignore(self.advance())
          }
          closed = true
          break
        }
        ignore(self.advance())
      }
      if !closed {
        raise SyntaxError("unterminated XML comment", start_span)
      }
    } else if self.starts_with("<?") {
      let start_span = self.span()
      ignore(self.advance())
      ignore(self.advance())
      let mut closed = false
      while !self.eof() {
        if self.starts_with("?>") {
          ignore(self.advance())
          ignore(self.advance())
          closed = true
          break
        }
        ignore(self.advance())
      }
      if !closed {
        raise SyntaxError("unterminated processing instruction", start_span)
      }
    } else if self.starts_with("<!DOCTYPE") {
      let start_span = self.span()
      let mut closed = false
      while !self.eof() {
        match self.advance() {
          Some('>') => {
            closed = true
            break
          }
          _ => ()
        }
      }
      if !closed {
        raise SyntaxError("unterminated DOCTYPE declaration", start_span)
      }
    } else {
      break
    }
  }
}

///|
fn Parser::read_name(self : Parser) -> String raise XmlError {
  let start_span = self.span()
  match self.peek() {
    Some(c) if is_name_start(c) => ()
    _ => raise SyntaxError("expected XML identifier", start_span)
  }
  let buf = StringBuilder()
  while true {
    match self.peek() {
      Some(c) if is_name_char(c) => {
        buf.write_char(c)
        ignore(self.advance())
      }
      _ => break
    }
  }
  buf.to_string()
}

///|
fn decode_entity(name : String, span : SourceSpan) -> Char raise XmlError {
  match name {
    "amp" => '&'
    "lt" => '<'
    "gt" => '>'
    "quot" => '"'
    "apos" => '\''
    _ =>
      if name.has_prefix("#x") || name.has_prefix("#X") {
        let hex_str = name[2:]
        let code = @string.parse_int(hex_str, radix=16) catch {
          _ => raise SyntaxError("invalid hex entity &" + name + ";", span)
        }
        code.to_char().unwrap_or_else(() => '?')
      } else if name.has_prefix("#") {
        let dec_str = name[1:]
        let code = @string.parse_int(dec_str, radix=10) catch {
          _ => raise SyntaxError("invalid decimal entity &" + name + ";", span)
        }
        code.to_char().unwrap_or_else(() => '?')
      } else {
        raise SyntaxError("unknown XML entity &" + name + ";", span)
      }
  }
}

///|
fn Parser::read_attr_value(self : Parser) -> String raise XmlError {
  let start_span = self.span()
  let quote = match self.advance() {
    Some('"') => '"'
    Some('\'') => '\''
    _ =>
      raise SyntaxError("expected quote to start attribute value", start_span)
  }
  let buf = StringBuilder()
  while true {
    match self.advance() {
      None => raise SyntaxError("unterminated attribute value", start_span)
      Some(c) if c == quote => break
      Some('&') => {
        let ent_span = self.span()
        let ebuf = StringBuilder()
        let mut closed = false
        while !self.eof() {
          match self.advance() {
            Some(';') => {
              closed = true
              break
            }
            Some(ec) => ebuf.write_char(ec)
            None => break
          }
        }
        if !closed {
          raise SyntaxError("unterminated XML entity", ent_span)
        }
        buf.write_char(decode_entity(ebuf.to_string(), ent_span))
      }
      Some(c) => buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
fn Parser::parse_element(self : Parser) -> XmlElement raise XmlError {
  let elem_span = self.span()
  match self.advance() {
    Some('<') => ()
    _ => raise SyntaxError("expected '<'", elem_span)
  }
  let tag = self.read_name()
  let attrs : Array[XmlAttr] = []
  let seen_attrs : Map[String, Bool] = Map([])
  while true {
    self.skip_ws()
    match self.peek() {
      None =>
        raise SyntaxError("unexpected EOF inside <" + tag + ">", elem_span)
      Some('/') => {
        ignore(self.advance())
        match self.advance() {
          Some('>') => return { tag, attrs, children: [], span: elem_span, }
          _ => raise SyntaxError("expected '>' after '/'", self.span())
        }
      }
      Some('>') => {
        ignore(self.advance())
        break
      }
      _ => {
        let attr_span = self.span()
        let aname = self.read_name()
        self.skip_ws()
        match self.advance() {
          Some('=') => ()
          _ =>
            raise SyntaxError(
              "expected '=' after attribute '" + aname + "'",
              self.span(),
            )
        }
        self.skip_ws()
        let aval = self.read_attr_value()
        if seen_attrs.contains(aname) {
          raise SyntaxError(
            "duplicate attribute '" + aname + "' on <" + tag + ">",
            attr_span,
          )
        }
        seen_attrs[aname] = true
        attrs.push({ name: aname, value: aval, span: attr_span, })
      }
    }
  }
  let children : Array[XmlElement] = []
  while true {
    self.skip_misc()
    if self.eof() {
      raise SyntaxError("unclosed tag <" + tag + ">", elem_span)
    }
    if self.starts_with("</") {
      let close_span = self.span()
      ignore(self.advance())
      ignore(self.advance())
      let close_tag = self.read_name()
      self.skip_ws()
      match self.advance() {
        Some('>') => ()
        _ => raise SyntaxError("expected '>' in closing tag", self.span())
      }
      if close_tag != tag {
        raise SyntaxError(
          "mismatched closing tag </" + close_tag + "> for <" + tag + ">",
          close_span,
        )
      }
      break
    } else if self.peek() == Some('<') {
      children.push(self.parse_element())
    } else {
      // Skip character data between child tags (MJCF uses attributes, not text nodes)
      while !self.eof() && self.peek() != Some('<') {
        ignore(self.advance())
      }
    }
  }
  { tag, attrs, children, span: elem_span, }
}

///|
/// Parse an MJCF XML document into a span-preserving DOM element tree.
pub fn parse_document(
  input : String,
  file~ : String = "<memory>",
) -> XmlElement raise XmlError {
  let chars = input.to_array()
  let mut start = 0
  // Strip optional UTF-8 BOM
  if chars.length() > 0 && chars[0] == '\u{FEFF}' {
    start = 1
  }
  let p : Parser = { file, chars, pos: start, line: 1, col: 1, }
  p.skip_misc()
  if p.eof() {
    raise SyntaxError("empty XML document", p.span())
  }
  let root = p.parse_element()
  p.skip_misc()
  if !p.eof() {
    raise SyntaxError("trailing content after root element", p.span())
  }
  root
}

// ============================================================================
// MJCF Numeric & List Attribute Parsers (supports leading-dot `.07`, `-.06`)
// ============================================================================

///|
/// Normalize MJCF leading-dot numeric literals (e.g. `.07` -> `0.07`, `-.06` -> `-0.06`,
/// `+.5` -> `0.5`, `1.` -> `1.0`) before invoking `@string.parse_double`.
pub fn normalize_mjcf_float(tok : String) -> String {
  let s = tok.trim_by(is_ws).to_owned()
  if s.length() == 0 {
    return s
  }
  let chars = s.to_array()
  let buf = StringBuilder()
  let mut idx = 0
  if chars[0] == '+' {
    idx = 1
  } else if chars[0] == '-' {
    buf.write_char('-')
    idx = 1
  }
  if idx < chars.length() && chars[idx] == '.' {
    buf.write_char('0')
  }
  for i = idx; i < chars.length(); i = i + 1 {
    buf.write_char(chars[i])
  }
  let out = buf.to_string()
  let oc = out.to_array()
  if oc.length() > 0 && oc[oc.length() - 1] == '.' {
    buf.write_char('0')
    buf.to_string()
  } else {
    out
  }
}

///|
pub fn parse_double_mjcf(tok : String) -> Double raise {
  let norm = normalize_mjcf_float(tok)
  @string.parse_double(norm)
}

///|
pub fn split_ws(s : String) -> Array[String] {
  let out : Array[String] = []
  let chars = s.to_array()
  let mut i = 0
  let n = chars.length()
  while i < n {
    while i < n && is_ws(chars[i]) {
      i = i + 1
    }
    if i >= n {
      break
    }
    let buf = StringBuilder()
    while i < n && !is_ws(chars[i]) {
      buf.write_char(chars[i])
      i = i + 1
    }
    out.push(buf.to_string())
  }
  out
}

///|
pub fn parse_doubles(s : String) -> Array[Double] raise {
  let toks = split_ws(s)
  let out : Array[Double] = []
  for t in toks {
    out.push(parse_double_mjcf(t))
  }
  out
}

///|
pub fn parse_ints(s : String) -> Array[Int32] raise {
  let toks = split_ws(s)
  let out : Array[Int32] = []
  for t in toks {
    out.push(@string.parse_int(t))
  }
  out
}

///|
pub fn parse_bool_mjcf(s : String) -> Bool raise {
  let t = s.trim_by(is_ws).to_owned()
  match t {
    "true" | "1" => true
    "false" | "0" => false
    _ => fail("invalid MJCF boolean: " + s)
  }
}

// ============================================================================
// Deterministic XML Serializer
// ============================================================================

///|
pub fn escape_attr(s : String) -> String {
  let buf = StringBuilder()
  for c in s.to_array() {
    match c {
      '&' => buf.write_string("&amp;")
      '<' => buf.write_string("&lt;")
      '>' => buf.write_string("&gt;")
      '"' => buf.write_string("&quot;")
      '\'' => buf.write_string("&apos;")
      _ => buf.write_char(c)
    }
  }
  buf.to_string()
}

///|
fn write_indent(buf : StringBuilder, depth : Int32) -> Unit {
  for _i = 0; _i < depth; _i = _i + 1 {
    buf.write_string("  ")
  }
}

///|
fn write_element(buf : StringBuilder, elem : XmlElement, depth : Int32) -> Unit {
  write_indent(buf, depth)
  buf.write_char('<')
  buf.write_string(elem.tag)
  for a in elem.attrs {
    buf.write_char(' ')
    buf.write_string(a.name)
    buf.write_string("=\"")
    buf.write_string(escape_attr(a.value))
    buf.write_char('"')
  }
  if elem.children.length() == 0 {
    buf.write_string("/>\n")
  } else {
    buf.write_string(">\n")
    for c in elem.children {
      write_element(buf, c, depth + 1)
    }
    write_indent(buf, depth)
    buf.write_string("</")
    buf.write_string(elem.tag)
    buf.write_string(">\n")
  }
}

///|
pub fn serialize_document(root : XmlElement) -> String {
  let buf = StringBuilder()
  write_element(buf, root, 0)
  buf.to_string()
}
