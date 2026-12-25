///|
#derive(Eq, Debug)
pub(all) enum Severity {
  Error
  Warning
}

///|
#derive(Eq, Debug)
pub(all) struct Diagnostic {
  code : String
  severity : Severity
  message : String
  span : @xml.SourceSpan
}

///|
pub fn Diagnostic::format(self : Diagnostic) -> String {
  let sev = match self.severity {
    Error => "error"
    Warning => "warning"
  }
  "[" +
  self.code +
  "] " +
  sev +
  " at " +
  self.span.format() +
  ": " +
  self.message
}

///|
#derive(Eq, Debug)
pub(all) struct ValidationReport {
  diagnostics : Array[Diagnostic]
}

///|
pub fn ValidationReport::error_count(self : ValidationReport) -> Int32 {
  let mut n = 0
  for d in self.diagnostics {
    if d.severity == Error {
      n = n + 1
    }
  }
  n
}

///|
pub fn ValidationReport::warning_count(self : ValidationReport) -> Int32 {
  let mut n = 0
  for d in self.diagnostics {
    if d.severity == Warning {
      n = n + 1
    }
  }
  n
}

///|
pub fn ValidationReport::is_valid(self : ValidationReport) -> Bool {
  self.error_count() == 0
}

///|
fn collect_defined_classes(
  defs : Array[@ast.RawDefault],
  out : Map[String, Bool],
  diags : Array[Diagnostic],
) -> Unit {
  for d in defs {
    if d.class_name != "" {
      if out.contains(d.class_name) && d.class_name != "main" {
        diags.push({
          code: "MJ009",
          severity: Error,
          message: "duplicate <default> class name '" + d.class_name + "'",
          span: d.span,
        })
      }
      out[d.class_name] = true
    }
    collect_defined_classes(d.children, out, diags)
  }
}

///|
fn check_raw_tree(
  node : @ast.RawNode,
  classes : Map[String, Bool],
  meshes : Map[String, Bool],
  materials : Map[String, Bool],
  names_by_ns : Map[String, Map[String, @xml.SourceSpan]],
  autolimits : Bool,
  diags : Array[Diagnostic],
) -> Unit {
  // Check referenced class / childclass
  match node.get("class") {
    Some(c) if !classes.contains(c) =>
      diags.push({
        code: "MJ010",
        severity: Error,
        message: "undefined default class '" + c + "' on <" + node.tag + ">",
        span: node.attr_span("class"),
      })
    _ => ()
  }
  match node.get("childclass") {
    Some(c) if !classes.contains(c) =>
      diags.push({
        code: "MJ010",
        severity: Error,
        message: "undefined childclass '" + c + "' on <" + node.tag + ">",
        span: node.attr_span("childclass"),
      })
    _ => ()
  }
  // Check duplicate names within each MuJoCo namespace
  let ns = match node.tag {
    "body" => "body"
    "joint" | "freejoint" => "joint"
    "geom" => "geom"
    "site" => "site"
    "camera" => "camera"
    "light" => "light"
    _ => ""
  }
  if ns != "" {
    match node.get("name") {
      Some(nm) if nm != "" => {
        let map = match names_by_ns.get(ns) {
          Some(m) => m
          None => {
            let m : Map[String, @xml.SourceSpan] = Map([])
            names_by_ns[ns] = m
            m
          }
        }
        if map.contains(nm) {
          diags.push({
            code: "MJ009",
            severity: Error,
            message: "duplicate " + ns + " name '" + nm + "'",
            span: node.attr_span("name"),
          })
        } else {
          map[nm] = node.span
        }
      }
      _ => ()
    }
  }
  // Check conflicting orientation attributes on the same element
  let mut orient_cnt = 0
  if node.attrs.contains("quat") {
    orient_cnt = orient_cnt + 1
  }
  if node.attrs.contains("axisangle") {
    orient_cnt = orient_cnt + 1
  }
  if node.attrs.contains("euler") {
    orient_cnt = orient_cnt + 1
  }
  if node.attrs.contains("xyaxes") {
    orient_cnt = orient_cnt + 1
  }
  if node.attrs.contains("zaxis") {
    orient_cnt = orient_cnt + 1
  }
  if orient_cnt > 1 {
    diags.push({
      code: "MJ002",
      severity: Error,
      message: "multiple mutually exclusive orientation attributes on <" +
      node.tag +
      ">",
      span: node.span,
    })
  }
  // Check non-unit authored quaternion (warning, MuJoCo auto-normalizes unless zero)
  match node.get("quat") {
    Some(qs) => {
      let v = @xml.parse_doubles(qs) catch { _ => [] }
      if v.length() == 4 {
        let n2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2] + v[3] * v[3]
        if n2 < 1.0e-20 {
          diags.push({
            code: "MJ004",
            severity: Error,
            message: "quaternion norm is zero on <" + node.tag + ">",
            span: node.attr_span("quat"),
          })
        } else {
          let diff = if n2 > 1.0 { n2 - 1.0 } else { 1.0 - n2 }
          if diff > 1.0e-3 {
            diags.push({
              code: "MJ004",
              severity: Warning,
              message: "authored quaternion is not unit-length (will be normalized by compiler)",
              span: node.attr_span("quat"),
            })
          }
        }
      }
    }
    None => ()
  }
  // Geom asset reference checks
  if node.tag == "geom" {
    match node.get("mesh") {
      Some(mn) if mn != "" && !meshes.contains(mn) =>
        diags.push({
          code: "MJ010",
          severity: Error,
          message: "geom references undefined mesh asset '" + mn + "'",
          span: node.attr_span("mesh"),
        })
      _ => ()
    }
    match node.get("material") {
      Some(mat) if mat != "" && !materials.contains(mat) =>
        diags.push({
          code: "MJ010",
          severity: Error,
          message: "geom references undefined material '" + mat + "'",
          span: node.attr_span("material"),
        })
      _ => ()
    }
    match node.get("mass") {
      Some(ms) => {
        let mv = @xml.parse_double_mjcf(ms) catch { _ => 0.0 }
        if mv < 0.0 {
          diags.push({
            code: "MJ005",
            severity: Error,
            message: "geom mass cannot be negative",
            span: node.attr_span("mass"),
          })
        }
      }
      None => ()
    }
    match node.get("density") {
      Some(ds) => {
        let dv = @xml.parse_double_mjcf(ds) catch { _ => 1000.0 }
        if dv < 0.0 {
          diags.push({
            code: "MJ005",
            severity: Error,
            message: "geom density cannot be negative",
            span: node.attr_span("density"),
          })
        }
      }
      None => ()
    }
  }
  // Joint range + autolimits=false check
  if node.tag == "joint" {
    match node.get("range") {
      Some(rs) => {
        let v = @xml.parse_doubles(rs) catch { _ => [] }
        if v.length() == 2 {
          if v[0] >= v[1] && (v[0] != 0.0 || v[1] != 0.0) {
            diags.push({
              code: "MJ008",
              severity: Error,
              message: "joint range lower bound must be strictly less than upper bound",
              span: node.attr_span("range"),
            })
          }
          if !autolimits &&
            !node.attrs.contains("limited") &&
            (v[0] != 0.0 || v[1] != 0.0) {
            diags.push({
              code: "MJ008",
              severity: Error,
              message: "joint specifies nonzero range while autolimits=\"false\" and limited is omitted",
              span: node.attr_span("range"),
            })
          }
          if node.get("type") == Some("ball") && v[0] != 0.0 {
            diags.push({
              code: "MJ008",
              severity: Error,
              message: "ball joint range lower bound must be 0",
              span: node.attr_span("range"),
            })
          }
        }
      }
      None => ()
    }
  }
  for ch in node.children {
    check_raw_tree(
      ch, classes, meshes, materials, names_by_ns, autolimits, diags,
    )
  }
}

///|
/// Validate a compiled `MjModel` for physical invariants, joint bounds, cross-references,
/// and keyframe dimensions.
pub fn validate_model(m : @model.MjModel) -> ValidationReport {
  let diags : Array[Diagnostic] = []
  let tendon_names : Map[String, Bool] = Map([])
  for t in m.tendons {
    if t.name != "" {
      if tendon_names.contains(t.name) {
        diags.push({
          code: "MJ009",
          severity: Error,
          message: "duplicate tendon name '" + t.name + "'",
          span: t.span,
        })
      }
      tendon_names[t.name] = true
    }
    for term in t.terms {
      if term.kind == "joint" &&
        term.target_name != "" &&
        !m.joint_by_name.contains(term.target_name) {
        diags.push({
          code: "MJ010",
          severity: Error,
          message: "tendon '" +
          t.name +
          "' references undefined joint '" +
          term.target_name +
          "'",
          span: t.span,
        })
      } else if term.kind == "site" &&
        term.target_name != "" &&
        !m.site_by_name.contains(term.target_name) {
        diags.push({
          code: "MJ010",
          severity: Error,
          message: "tendon '" +
          t.name +
          "' references undefined site '" +
          term.target_name +
          "'",
          span: t.span,
        })
      } else if term.kind == "geom" &&
        term.target_name != "" &&
        !m.geom_by_name.contains(term.target_name) {
        diags.push({
          code: "MJ010",
          severity: Error,
          message: "tendon '" +
          t.name +
          "' references undefined geom '" +
          term.target_name +
          "'",
          span: t.span,
        })
      }
    }
  }
  let actuator_names : Map[String, Bool] = Map([])
  for act in m.actuators {
    if act.name != "" {
      if actuator_names.contains(act.name) {
        diags.push({
          code: "MJ009",
          severity: Error,
          message: "duplicate actuator name '" + act.name + "'",
          span: act.span,
        })
      }
      actuator_names[act.name] = true
    }
    if act.target_name != "" {
      match act.target_type {
        "joint" =>
          if !m.joint_by_name.contains(act.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "actuator '" +
              act.name +
              "' references undefined joint '" +
              act.target_name +
              "'",
              span: act.span,
            })
          }
        "tendon" =>
          if !tendon_names.contains(act.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "actuator '" +
              act.name +
              "' references undefined tendon '" +
              act.target_name +
              "'",
              span: act.span,
            })
          }
        "site" =>
          if !m.site_by_name.contains(act.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "actuator '" +
              act.name +
              "' references undefined site '" +
              act.target_name +
              "'",
              span: act.span,
            })
          }
        "body" =>
          if !m.body_by_name.contains(act.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "actuator '" +
              act.name +
              "' references undefined body '" +
              act.target_name +
              "'",
              span: act.span,
            })
          }
        _ => ()
      }
    }
    match act.extra_attrs.get("cranksite") {
      Some(cs) if cs != "" && !m.site_by_name.contains(cs) =>
        diags.push({
          code: "MJ010",
          severity: Error,
          message: "actuator '" +
          act.name +
          "' references undefined cranksite '" +
          cs +
          "'",
          span: act.span,
        })
      _ => ()
    }
    match act.extra_attrs.get("slidersite") {
      Some(ss) if ss != "" && !m.site_by_name.contains(ss) =>
        diags.push({
          code: "MJ010",
          severity: Error,
          message: "actuator '" +
          act.name +
          "' references undefined slidersite '" +
          ss +
          "'",
          span: act.span,
        })
      _ => ()
    }
  }
  for sens in m.sensors {
    if sens.target_name != "" {
      match sens.target_attr {
        "joint" =>
          if !m.joint_by_name.contains(sens.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "sensor '" +
              sens.name +
              "' references undefined joint '" +
              sens.target_name +
              "'",
              span: sens.span,
            })
          }
        "site" =>
          if !m.site_by_name.contains(sens.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "sensor '" +
              sens.name +
              "' references undefined site '" +
              sens.target_name +
              "'",
              span: sens.span,
            })
          }
        "geom" =>
          if !m.geom_by_name.contains(sens.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "sensor '" +
              sens.name +
              "' references undefined geom '" +
              sens.target_name +
              "'",
              span: sens.span,
            })
          }
        "body" =>
          if !m.body_by_name.contains(sens.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "sensor '" +
              sens.name +
              "' references undefined body '" +
              sens.target_name +
              "'",
              span: sens.span,
            })
          }
        "tendon" =>
          if !tendon_names.contains(sens.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "sensor '" +
              sens.name +
              "' references undefined tendon '" +
              sens.target_name +
              "'",
              span: sens.span,
            })
          }
        "actuator" =>
          if !actuator_names.contains(sens.target_name) {
            diags.push({
              code: "MJ010",
              severity: Error,
              message: "sensor '" +
              sens.name +
              "' references undefined actuator '" +
              sens.target_name +
              "'",
              span: sens.span,
            })
          }
        _ => ()
      }
    }
  }
  // Physical body mass & inertia checks
  for i = 1; i < m.bodies.length(); i = i + 1 {
    let b = m.bodies[i]
    if b.mass < 0.0 || b.mass.is_nan() || b.mass.is_inf() {
      diags.push({
        code: "MJ005",
        severity: Error,
        message: "body '" + b.name + "' has invalid mass",
        span: b.span,
      })
    }
    if b.mass > 0.0 {
      if !b.inertia.is_finite() ||
        b.inertia.x <= 0.0 ||
        b.inertia.y <= 0.0 ||
        b.inertia.z <= 0.0 {
        diags.push({
          code: "MJ006",
          severity: Error,
          message: "body '" + b.name + "' has non-positive principal inertia",
          span: b.span,
        })
      } else if !@inertia.satisfies_triangle_inequality(b.inertia) {
        diags.push({
          code: "MJ006",
          severity: Error,
          message: "body '" +
          b.name +
          "' principal inertia violates rigid-body triangle inequality (I_a + I_b >= I_c)",
          span: b.span,
        })
      }
    } else if b.dof_num > 0 {
      diags.push({
        code: "MJ012",
        severity: Warning,
        message: "movable body '" +
        b.name +
        "' has zero mass/inertia (may be singular in dynamics)",
        span: b.span,
      })
    }
  }
  // Joint bounds check
  for j in m.joints {
    if j.limited && j.range_min >= j.range_max {
      diags.push({
        code: "MJ008",
        severity: Error,
        message: "limited joint '" + j.name + "' has invalid range (min >= max)",
        span: j.span,
      })
    }
    if j.joint_type == @model.Ball && j.limited && j.range_min != 0.0 {
      diags.push({
        code: "MJ008",
        severity: Error,
        message: "limited ball joint '" + j.name + "' must have range_min == 0",
        span: j.span,
      })
    }
  }
  // Keyframe dimension check
  for k in m.keyframes {
    if k.qpos.length() > 0 && k.qpos.length() != m.nq {
      diags.push({
        code: "MJ011",
        severity: Error,
        message: "keyframe '" +
        k.name +
        "' qpos length (" +
        k.qpos.length().to_string() +
        ") does not match model nq (" +
        m.nq.to_string() +
        ")",
        span: k.span,
      })
    }
    if k.qvel.length() > 0 && k.qvel.length() != m.nv {
      diags.push({
        code: "MJ011",
        severity: Error,
        message: "keyframe '" +
        k.name +
        "' qvel length (" +
        k.qvel.length().to_string() +
        ") does not match model nv (" +
        m.nv.to_string() +
        ")",
        span: k.span,
      })
    }
  }
  { diagnostics: diags, }
}

///|
/// Full end-to-end static linter on raw MJCF XML (syntax, AST, compilation, schema, and physics invariants).
pub fn lint_xml(
  input : String,
  file~ : String = "<memory>",
  includes~ : Map[String, String] = Map([]),
) -> ValidationReport {
  let diags : Array[Diagnostic] = []
  let raw = @ast.parse_raw(input, file~, includes~) catch {
    @ast.InvalidRoot(msg, sp) => {
      diags.push({ code: "MJ000", severity: Error, message: msg, span: sp, })
      return { diagnostics: diags, }
    }
    @ast.IncludeNotFound(msg, sp) => {
      diags.push({ code: "MJ013", severity: Error, message: msg, span: sp, })
      return { diagnostics: diags, }
    }
    @ast.IncludeCycle(msg, sp) => {
      diags.push({ code: "MJ013", severity: Error, message: msg, span: sp, })
      return { diagnostics: diags, }
    }
    @ast.XmlFailure(msg, sp) => {
      diags.push({ code: "MJ000", severity: Error, message: msg, span: sp, })
      return { diagnostics: diags, }
    }
  }
  let classes : Map[String, Bool] = Map([("main", true)])
  collect_defined_classes(raw.defaults, classes, diags)
  let meshes : Map[String, Bool] = Map([])
  let materials : Map[String, Bool] = Map([])
  for a in raw.assets {
    if a.tag == "mesh" {
      match a.get("name") {
        Some(nm) if nm != "" => meshes[nm] = true
        _ =>
          match a.get("file") {
            Some(f) if f != "" => meshes[f] = true
            _ => ()
          }
      }
    } else if a.tag == "material" {
      match a.get("name") {
        Some(nm) if nm != "" => materials[nm] = true
        _ => ()
      }
    }
  }
  let autolimits = match raw.compiler {
    Some(c) =>
      match c.get("autolimits") {
        Some("false") | Some("0") => false
        _ => true
      }
    None => true
  }
  let names_by_ns : Map[String, Map[String, @xml.SourceSpan]] = Map([])
  match raw.worldbody {
    Some(wb) =>
      check_raw_tree(
        wb, classes, meshes, materials, names_by_ns, autolimits, diags,
      )
    None => ()
  }
  let compiled : Result[@model.MjModel, @compiler.CompileError] = Ok(
    @compiler.compile_raw(raw),
  ) catch {
    e => Err(e)
  }
  match compiled {
    Err(@compiler.InvalidConfig(msg, sp)) =>
      diags.push({ code: "MJ001", severity: Error, message: msg, span: sp, })
    Err(@compiler.InvalidAttribute(msg, sp)) =>
      diags.push({ code: "MJ003", severity: Error, message: msg, span: sp, })
    Err(@compiler.InvalidTopology(msg, sp)) =>
      diags.push({ code: "MJ007", severity: Error, message: msg, span: sp, })
    Err(@compiler.AstFailure(msg, sp)) =>
      diags.push({ code: "MJ000", severity: Error, message: msg, span: sp, })
    Ok(m) => {
      let model_rep = validate_model(m)
      for d in model_rep.diagnostics {
        diags.push(d)
      }
    }
  }
  { diagnostics: diags, }
}
