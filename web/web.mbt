///|
fn fmt_f(x : Double) -> String {
  let clean = if @m3.abs_d(x) < 1.0e-15 { 0.0 } else { x }
  clean.to_string()
}

///|
fn j_str(s : String) -> String {
  let buf = StringBuilder()
  buf.write_char('"')
  for c in s.to_array() {
    match c {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(c)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
fn j_vec3(v : @m3.Vec3) -> String {
  "[" + fmt_f(v.x) + "," + fmt_f(v.y) + "," + fmt_f(v.z) + "]"
}

///|
fn j_quat(q : @m3.Quat) -> String {
  "[" +
  fmt_f(q.w) +
  "," +
  fmt_f(q.x) +
  "," +
  fmt_f(q.y) +
  "," +
  fmt_f(q.z) +
  "]"
}

///|
fn j_arr(a : Array[Double]) -> String {
  let buf = StringBuilder()
  buf.write_char('[')
  for i = 0; i < a.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(fmt_f(a[i]))
  }
  buf.write_char(']')
  buf.to_string()
}

///|
fn jtype_str(t : @model.JointType) -> String {
  match t {
    @model.Free => "free"
    @model.Ball => "ball"
    @model.Slide => "slide"
    @model.Hinge => "hinge"
  }
}

///|
/// Run the static MJCF schema & physical invariant linter and return a JSON report.
#export_name("lint_json")
pub fn lint_json(xml_src : String) -> String {
  let rep = @validate.lint_xml(xml_src, file="editor.xml")
  let buf = StringBuilder()
  buf.write_string("{\"valid\":")
  buf.write_string(if rep.is_valid() { "true" } else { "false" })
  buf.write_string(",\"errors\":")
  buf.write_string(rep.error_count().to_string())
  buf.write_string(",\"warnings\":")
  buf.write_string(rep.warning_count().to_string())
  buf.write_string(",\"diagnostics\":[")
  for i = 0; i < rep.diagnostics.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let d = rep.diagnostics[i]
    buf.write_string("{\"code\":")
    buf.write_string(j_str(d.code))
    buf.write_string(",\"severity\":")
    buf.write_string(
      j_str(if d.severity == @validate.Error { "error" } else { "warning" }),
    )
    buf.write_string(",\"line\":")
    buf.write_string(d.span.line.to_string())
    buf.write_string(",\"col\":")
    buf.write_string(d.span.col.to_string())
    buf.write_string(",\"message\":")
    buf.write_string(j_str(d.message))
    buf.write_char('}')
  }
  buf.write_string("]}")
  buf.to_string()
}

///|
/// Compile MJCF XML and emit canonical MuJoCo-ready XML (or JSON error string prefixed with "ERROR: ").
#export_name("canonical_xml")
pub fn canonical_xml(xml_src : String) -> String {
  let m = @compiler.compile_xml(xml_src, file="editor.xml") catch {
    @compiler.InvalidConfig(msg, sp) =>
      return "ERROR: " + msg + " @ " + sp.format()
    @compiler.InvalidAttribute(msg, sp) =>
      return "ERROR: " + msg + " @ " + sp.format()
    @compiler.InvalidTopology(msg, sp) =>
      return "ERROR: " + msg + " @ " + sp.format()
    @compiler.AstFailure(msg, sp) =>
      return "ERROR: " + msg + " @ " + sp.format()
  }
  @ser.to_canonical_xml(m)
}

///|
/// Compile MJCF XML, evaluate FK, Jacobians, Mass Matrix M(q), and RNEA bias forces,
/// returning a rich JSON payload for browser-side interactive inspection.
#export_name("inspect_json")
pub fn inspect_json(
  xml_src : String,
  qpos_str : String,
  qvel_str : String,
) -> String {
  let lint = lint_json(xml_src)
  let m = @compiler.compile_xml(xml_src, file="editor.xml") catch {
    @compiler.InvalidConfig(msg, sp) =>
      return "{\"ok\":false,\"error\":" +
        j_str(msg + " @ " + sp.format()) +
        ",\"lint\":" +
        lint +
        "}"
    @compiler.InvalidAttribute(msg, sp) =>
      return "{\"ok\":false,\"error\":" +
        j_str(msg + " @ " + sp.format()) +
        ",\"lint\":" +
        lint +
        "}"
    @compiler.InvalidTopology(msg, sp) =>
      return "{\"ok\":false,\"error\":" +
        j_str(msg + " @ " + sp.format()) +
        ",\"lint\":" +
        lint +
        "}"
    @compiler.AstFailure(msg, sp) =>
      return "{\"ok\":false,\"error\":" +
        j_str(msg + " @ " + sp.format()) +
        ",\"lint\":" +
        lint +
        "}"
  }
  let qpos = if qpos_str == "" || qpos_str == "default" {
    m.qpos0.copy()
  } else {
    let parsed = @xml.parse_doubles(qpos_str) catch { _ => m.qpos0.copy() }
    if parsed.length() == m.nq {
      parsed
    } else {
      m.qpos0.copy()
    }
  }
  let qvel = if qvel_str == "" || qvel_str == "zero" {
    Array::make(m.nv, 0.0)
  } else {
    let parsed = @xml.parse_doubles(qvel_str) catch {
      _ => Array::make(m.nv, 0.0)
    }
    if parsed.length() == m.nv {
      parsed
    } else {
      Array::make(m.nv, 0.0)
    }
  }
  let d = @kin.forward_kinematics(m, qpos) catch {
    e =>
      return "{\"ok\":false,\"error\":" +
        j_str(e.to_string()) +
        ",\"lint\":" +
        lint +
        "}"
  }
  let mm = @dyn.mass_matrix(m, d) catch {
    e =>
      return "{\"ok\":false,\"error\":" +
        j_str(e.to_string()) +
        ",\"lint\":" +
        lint +
        "}"
  }
  let bias = @dyn.rnea_bias(m, d, qvel) catch {
    e =>
      return "{\"ok\":false,\"error\":" +
        j_str(e.to_string()) +
        ",\"lint\":" +
        lint +
        "}"
  }
  let grav = @dyn.gravity_forces(m, d) catch { _ => Array::make(m.nv, 0.0) }
  let last_b = if m.bodies.length() > 1 { m.bodies.length() - 1 } else { 0 }
  let jac = if m.sites.length() > 0 {
    @kin.jac_site(m, d, m.sites.length() - 1) catch {
      _ => { nv: m.nv, jacp: [], jacr: [], }
    }
  } else {
    @kin.jac_body(m, d, last_b) catch {
      _ => { nv: m.nv, jacp: [], jacr: [], }
    }
  }
  let jac_target = if m.sites.length() > 0 {
    "site:" + m.sites[m.sites.length() - 1].name
  } else {
    "body:" + m.bodies[last_b].name
  }
  let buf = StringBuilder()
  buf.write_string("{\"ok\":true,\"model\":")
  buf.write_string(j_str(m.name))
  buf.write_string(",\"nbody\":")
  buf.write_string(m.bodies.length().to_string())
  buf.write_string(",\"njnt\":")
  buf.write_string(m.joints.length().to_string())
  buf.write_string(",\"nq\":")
  buf.write_string(m.nq.to_string())
  buf.write_string(",\"nv\":")
  buf.write_string(m.nv.to_string())
  buf.write_string(",\"ngeom\":")
  buf.write_string(m.geoms.length().to_string())
  buf.write_string(",\"nsite\":")
  buf.write_string(m.sites.length().to_string())
  buf.write_string(",\"total_mass\":")
  buf.write_string(fmt_f(m.total_mass()))
  buf.write_string(",\"qpos0\":")
  buf.write_string(j_arr(m.qpos0))
  buf.write_string(",\"qpos\":")
  buf.write_string(j_arr(qpos))
  buf.write_string(",\"lint\":")
  buf.write_string(lint)
  buf.write_string(",\"bodies\":[")
  for i = 0; i < m.bodies.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let b = m.bodies[i]
    buf.write_string("{\"id\":")
    buf.write_string(b.id.to_string())
    buf.write_string(",\"name\":")
    buf.write_string(j_str(b.name))
    buf.write_string(",\"parent_id\":")
    buf.write_string(b.parent_id.to_string())
    buf.write_string(",\"mass\":")
    buf.write_string(fmt_f(b.mass))
    buf.write_string(",\"xpos\":")
    buf.write_string(j_vec3(d.xpos[i]))
    buf.write_string(",\"xquat\":")
    buf.write_string(j_quat(d.xquat[i]))
    buf.write_string(",\"xipos\":")
    buf.write_string(j_vec3(d.xipos[i]))
    buf.write_string(",\"subtree_com\":")
    buf.write_string(j_vec3(d.subtree_com[i]))
    buf.write_string(",\"inertia\":")
    buf.write_string(j_vec3(b.inertia))
    buf.write_char('}')
  }
  buf.write_string("],\"joints\":[")
  for i = 0; i < m.joints.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let j = m.joints[i]
    buf.write_string("{\"id\":")
    buf.write_string(j.id.to_string())
    buf.write_string(",\"name\":")
    buf.write_string(j_str(j.name))
    buf.write_string(",\"type\":")
    buf.write_string(j_str(jtype_str(j.joint_type)))
    buf.write_string(",\"body_id\":")
    buf.write_string(j.body_id.to_string())
    buf.write_string(",\"qpos_adr\":")
    buf.write_string(j.qpos_adr.to_string())
    buf.write_string(",\"dof_adr\":")
    buf.write_string(j.dof_adr.to_string())
    buf.write_string(",\"limited\":")
    buf.write_string(if j.limited { "true" } else { "false" })
    buf.write_string(",\"range_min\":")
    buf.write_string(fmt_f(j.range_min))
    buf.write_string(",\"range_max\":")
    buf.write_string(fmt_f(j.range_max))
    buf.write_string(",\"xanchor\":")
    buf.write_string(j_vec3(d.xanchor[i]))
    buf.write_string(",\"xaxis\":")
    buf.write_string(j_vec3(d.xaxis[i]))
    buf.write_char('}')
  }
  buf.write_string("],\"geoms\":[")
  for i = 0; i < m.geoms.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let g = m.geoms[i]
    buf.write_string("{\"id\":")
    buf.write_string(g.id.to_string())
    buf.write_string(",\"name\":")
    buf.write_string(j_str(g.name))
    buf.write_string(",\"body_id\":")
    buf.write_string(g.body_id.to_string())
    buf.write_string(",\"kind\":")
    buf.write_string(j_str(g.kind.as_str()))
    buf.write_string(",\"xpos\":")
    buf.write_string(j_vec3(d.geom_xpos[i]))
    buf.write_string(",\"size\":")
    buf.write_string(j_vec3(g.size))
    buf.write_char('}')
  }
  buf.write_string("],\"sites\":[")
  for i = 0; i < m.sites.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let s = m.sites[i]
    buf.write_string("{\"id\":")
    buf.write_string(s.id.to_string())
    buf.write_string(",\"name\":")
    buf.write_string(j_str(s.name))
    buf.write_string(",\"body_id\":")
    buf.write_string(s.body_id.to_string())
    buf.write_string(",\"xpos\":")
    buf.write_string(j_vec3(d.site_xpos[i]))
    buf.write_char('}')
  }
  buf.write_string("],\"jac_target\":")
  buf.write_string(j_str(jac_target))
  buf.write_string(",\"jacp\":")
  buf.write_string(j_arr(jac.jacp))
  buf.write_string(",\"jacr\":")
  buf.write_string(j_arr(jac.jacr))
  buf.write_string(",\"qM\":")
  buf.write_string(j_arr(mm.data))
  buf.write_string(",\"qfrc_bias\":")
  buf.write_string(j_arr(bias))
  buf.write_string(",\"gravity_forces\":")
  buf.write_string(j_arr(grav))
  let ke = @dyn.kinetic_energy(m, d, qvel) catch { _ => 0.0 }
  let pe = @dyn.potential_energy(m, d)
  buf.write_string(",\"kinetic_energy\":")
  buf.write_string(fmt_f(ke))
  buf.write_string(",\"potential_energy\":")
  buf.write_string(fmt_f(pe))
  buf.write_string(",\"canonical_xml\":")
  buf.write_string(j_str(@ser.to_canonical_xml(m)))
  buf.write_string("}")
  buf.to_string()
}

///|
/// Advance unconstrained rigid-body physics by `n_steps` RK4 steps of size `dt` in pure MoonBit,
/// returning updated `qpos`, `qvel`, kinetic energy, and potential energy as JSON for live 60fps UI animation.
#export_name("step_rk4_json")
pub fn step_rk4_json(
  xml_src : String,
  qpos_str : String,
  qvel_str : String,
  dt : Double,
  n_steps : Int32,
) -> String {
  let m = @compiler.compile_xml(xml_src, file="editor.xml") catch {
    _ => return "{\"ok\":false,\"error\":\"compile failed\"}"
  }
  let mut qpos = @xml.parse_doubles(qpos_str) catch { _ => m.qpos0.copy() }
  if qpos.length() != m.nq {
    qpos = m.qpos0.copy()
  }
  let mut qvel = @xml.parse_doubles(qvel_str) catch {
    _ => Array::make(m.nv, 0.0)
  }
  if qvel.length() != m.nv {
    qvel = Array::make(m.nv, 0.0)
  }
  let steps = if n_steps < 1 { 1 } else if n_steps > 20 { 20 } else { n_steps }
  for _s = 0; _s < steps; _s = _s + 1 {
    let (nq, nv) = @dyn.step_rk4(m, qpos, qvel, dt) catch {
      e => return "{\"ok\":false,\"error\":" + j_str(e.to_string()) + "}"
    }
    qpos = nq
    qvel = nv
  }
  let d = @kin.forward_kinematics(m, qpos) catch {
    e => return "{\"ok\":false,\"error\":" + j_str(e.to_string()) + "}"
  }
  let ke = @dyn.kinetic_energy(m, d, qvel) catch { _ => 0.0 }
  let pe = @dyn.potential_energy(m, d)
  let buf = StringBuilder()
  buf.write_string("{\"ok\":true,\"qpos\":")
  buf.write_string(j_arr(qpos))
  buf.write_string(",\"qvel\":")
  buf.write_string(j_arr(qvel))
  buf.write_string(",\"kinetic_energy\":")
  buf.write_string(fmt_f(ke))
  buf.write_string(",\"potential_energy\":")
  buf.write_string(fmt_f(pe))
  buf.write_string(",\"bodies\":[")
  for i = 0; i < m.bodies.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let b = m.bodies[i]
    buf.write_string("{\"id\":")
    buf.write_string(b.id.to_string())
    buf.write_string(",\"name\":")
    buf.write_string(j_str(b.name))
    buf.write_string(",\"parent_id\":")
    buf.write_string(b.parent_id.to_string())
    buf.write_string(",\"xpos\":")
    buf.write_string(j_vec3(d.xpos[i]))
    buf.write_string(",\"subtree_com\":")
    buf.write_string(j_vec3(d.subtree_com[i]))
    buf.write_char('}')
  }
  buf.write_string("],\"geoms\":[")
  for i = 0; i < m.geoms.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string("{\"kind\":")
    buf.write_string(j_str(m.geoms[i].kind.as_str()))
    buf.write_string(",\"xpos\":")
    buf.write_string(j_vec3(d.geom_xpos[i]))
    buf.write_char('}')
  }
  buf.write_string("],\"sites\":[")
  for i = 0; i < m.sites.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string("{\"xpos\":")
    buf.write_string(j_vec3(d.site_xpos[i]))
    buf.write_char('}')
  }
  buf.write_string("]}")
  buf.to_string()
}
