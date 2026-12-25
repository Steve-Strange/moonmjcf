///|
fn fmt_f(x : Double) -> String {
  let clean = if @m3.abs_d(x) < 1.0e-15 { 0.0 } else { x }
  clean.to_string()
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
fn j_mat3(m : @m3.Mat3) -> String {
  let a = m.to_array()
  let buf = StringBuilder()
  buf.write_char('[')
  for i = 0; i < 9; i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(fmt_f(a[i]))
  }
  buf.write_char(']')
  buf.to_string()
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
fn run_eval(xml_src : String, qpos_str : String, qvel_str : String) -> Unit {
  let m = @compiler.compile_xml(xml_src) catch {
    @compiler.InvalidConfig(msg, sp) => {
      println(
        "{\"ok\":false,\"error\":" + j_str(msg + " @ " + sp.format()) + "}",
      )
      return
    }
    @compiler.InvalidAttribute(msg, sp) => {
      println(
        "{\"ok\":false,\"error\":" + j_str(msg + " @ " + sp.format()) + "}",
      )
      return
    }
    @compiler.InvalidTopology(msg, sp) => {
      println(
        "{\"ok\":false,\"error\":" + j_str(msg + " @ " + sp.format()) + "}",
      )
      return
    }
    @compiler.AstFailure(msg, sp) => {
      println(
        "{\"ok\":false,\"error\":" + j_str(msg + " @ " + sp.format()) + "}",
      )
      return
    }
  }
  let qpos = if qpos_str == "" || qpos_str == "default" {
    m.qpos0.copy()
  } else {
    @xml.parse_doubles(qpos_str) catch {
      _ => {
        println("{\"ok\":false,\"error\":\"invalid qpos\"}")
        return
      }
    }
  }
  let qvel = if qvel_str == "" || qvel_str == "zero" {
    Array::make(m.nv, 0.0)
  } else {
    @xml.parse_doubles(qvel_str) catch {
      _ => {
        println("{\"ok\":false,\"error\":\"invalid qvel\"}")
        return
      }
    }
  }
  let d = @kin.forward_kinematics(m, qpos) catch {
    e => {
      println("{\"ok\":false,\"error\":" + j_str(e.to_string()) + "}")
      return
    }
  }
  let mm = @dyn.mass_matrix(m, d) catch {
    e => {
      println("{\"ok\":false,\"error\":" + j_str(e.to_string()) + "}")
      return
    }
  }
  let bias = @dyn.rnea_bias(m, d, qvel) catch {
    e => {
      println("{\"ok\":false,\"error\":" + j_str(e.to_string()) + "}")
      return
    }
  }
  let qacc = @dyn.forward_dynamics(m, d, qvel) catch {
    _ => Array::make(m.nv, 0.0)
  }
  // Last body & last site Jacobians (plus body 1)
  let last_b = if m.bodies.length() > 1 { m.bodies.length() - 1 } else { 0 }
  let j_last = @kin.jac_body(m, d, last_b) catch {
    e => {
      println("{\"ok\":false,\"error\":" + j_str(e.to_string()) + "}")
      return
    }
  }
  let j_last_com = @kin.jac_body_com(m, d, last_b) catch {
    e => {
      println("{\"ok\":false,\"error\":" + j_str(e.to_string()) + "}")
      return
    }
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
  buf.write_string(",\"qpos0\":")
  buf.write_string(j_arr(m.qpos0))
  buf.write_string(",\"body_mass\":[")
  for i = 0; i < m.bodies.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(fmt_f(m.bodies[i].mass))
  }
  buf.write_string("],\"body_ipos\":[")
  for i = 0; i < m.bodies.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_vec3(m.bodies[i].ipos))
  }
  buf.write_string("],\"body_inertia_mat\":[")
  for i = 0; i < m.bodies.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let b = m.bodies[i]
    let tensor = @m3.rotate_inertia_diag(b.inertia, b.iquat)
    buf.write_string(j_mat3(tensor))
  }
  buf.write_string("],\"xpos\":[")
  for i = 0; i < d.xpos.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_vec3(d.xpos[i]))
  }
  buf.write_string("],\"xquat\":[")
  for i = 0; i < d.xquat.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_quat(d.xquat[i]))
  }
  buf.write_string("],\"xmat\":[")
  for i = 0; i < d.xmat.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_mat3(d.xmat[i]))
  }
  buf.write_string("],\"xipos\":[")
  for i = 0; i < d.xipos.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_vec3(d.xipos[i]))
  }
  buf.write_string("],\"subtree_com\":[")
  for i = 0; i < d.subtree_com.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_vec3(d.subtree_com[i]))
  }
  buf.write_string("],\"geom_xpos\":[")
  for i = 0; i < d.geom_xpos.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_vec3(d.geom_xpos[i]))
  }
  buf.write_string("],\"site_xpos\":[")
  for i = 0; i < d.site_xpos.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_vec3(d.site_xpos[i]))
  }
  buf.write_string("],\"site_xmat\":[")
  for i = 0; i < d.site_xmat.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_mat3(d.site_xmat[i]))
  }
  buf.write_string("],\"xanchor\":[")
  for i = 0; i < d.xanchor.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_vec3(d.xanchor[i]))
  }
  buf.write_string("],\"xaxis\":[")
  for i = 0; i < d.xaxis.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(j_vec3(d.xaxis[i]))
  }
  buf.write_string("],\"jac_last_body_id\":")
  buf.write_string(last_b.to_string())
  buf.write_string(",\"jac_last_p\":")
  buf.write_string(j_arr(j_last.jacp))
  buf.write_string(",\"jac_last_r\":")
  buf.write_string(j_arr(j_last.jacr))
  buf.write_string(",\"jac_last_com_p\":")
  buf.write_string(j_arr(j_last_com.jacp))
  buf.write_string(",\"jac_last_com_r\":")
  buf.write_string(j_arr(j_last_com.jacr))
  if m.sites.length() > 0 {
    let js = @kin.jac_site(m, d, m.sites.length() - 1) catch {
      _ => { nv: m.nv, jacp: [], jacr: [], }
    }
    buf.write_string(",\"jac_last_site_p\":")
    buf.write_string(j_arr(js.jacp))
    buf.write_string(",\"jac_last_site_r\":")
    buf.write_string(j_arr(js.jacr))
  }
  buf.write_string(",\"qM\":")
  buf.write_string(j_arr(mm.data))
  buf.write_string(",\"qfrc_bias\":")
  buf.write_string(j_arr(bias))
  buf.write_string(",\"qacc\":")
  buf.write_string(j_arr(qacc))
  buf.write_string(",\"canonical_xml\":")
  buf.write_string(j_str(@ser.to_canonical_xml(m)))
  buf.write_string("}")
  println(buf.to_string())
}

///|
fn run_lint(xml_src : String) -> Unit {
  let rep = @validate.lint_xml(xml_src, file="input.xml")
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
    buf.write_string(",\"message\":")
    buf.write_string(j_str(d.message))
    buf.write_char('}')
  }
  buf.write_string("]}")
  println(buf.to_string())
}

///|
fn run_demo() -> Unit {
  println(
    "=== moonmjcf Demo: Pure-MoonBit MuJoCo MJCF Compiler, Linter, FK, Jacobian & Dynamics ===",
  )
  let robot_xml =
    #|<mujoco model="demo_manipulator">
    #|  <compiler angle="degree" autolimits="true"/>
    #|  <option timestep="0.002" gravity="0 0 -9.81"/>
    #|  <default>
    #|    <joint type="hinge" damping="0.5" armature="0.02" range="-120 120"/>
    #|    <default class="arm_geom">
    #|      <geom type="capsule" size="0.04" density="1000"/>
    #|    </default>
    #|  </default>
    #|  <worldbody>
    #|    <body name="base" pos="0 0 0.5" childclass="arm_geom">
    #|      <joint name="shoulder_yaw" axis="0 0 1" ref="0"/>
    #|      <geom name="link0" fromto="0 0 0 0 0 0.3"/>
    #|      <body name="upper_arm" pos="0 0 0.3">
    #|        <joint name="shoulder_pitch" axis="0 1 0" ref="15"/>
    #|        <geom name="link1" fromto="0 0 0 0.4 0 0"/>
    #|        <body name="forearm" pos="0.4 0 0">
    #|          <joint name="elbow" axis="0 1 0"/>
    #|          <geom name="link2" fromto="0 0 0 0.35 0 0"/>
    #|          <site name="ee" pos="0.35 0 0"/>
    #|        </body>
    #|      </body>
    #|    </body>
    #|  </worldbody>
    #|  <actuator>
    #|    <motor name="m_yaw" joint="shoulder_yaw" ctrlrange="-50 50"/>
    #|    <motor name="m_pitch" joint="shoulder_pitch" ctrlrange="-50 50"/>
    #|    <motor name="m_elbow" joint="elbow" ctrlrange="-30 30"/>
    #|  </actuator>
    #|</mujoco>
  let report = @mjcf.validate(robot_xml, file="demo_manipulator.xml")
  println(
    "[1] Validation: valid=" +
    report.is_valid().to_string() +
    " errors=" +
    report.error_count().to_string() +
    " warnings=" +
    report.warning_count().to_string(),
  )
  let m = @mjcf.compile(robot_xml, file="demo_manipulator.xml") catch {
    _ => {
      println("compile failed")
      return
    }
  }
  println(
    "[2] Compiled model='" +
    m.name +
    "' nbody=" +
    m.bodies.length().to_string() +
    " njnt=" +
    m.joints.length().to_string() +
    " nq=" +
    m.nq.to_string() +
    " nv=" +
    m.nv.to_string() +
    " total_mass=" +
    fmt_f(m.total_mass()) +
    " kg",
  )
  let qpos = [0.3, 0.5, -0.4]
  let qvel = [0.2, -0.3, 0.5]
  let d = @mjcf.forward_kinematics(m, qpos) catch { _ => return }
  let ee_id = m.site_id("ee").unwrap()
  println(
    "[3] FK end-effector site 'ee' world pos = " + j_vec3(d.site_xpos[ee_id]),
  )
  println(
    "    subtree COM (whole robot)          = " + j_vec3(d.subtree_com[1]),
  )
  let jac = @mjcf.jac_site(m, d, ee_id) catch { _ => return }
  println("[4] Analytic 3x3 linear Jacobian jacp  = " + j_arr(jac.jacp))
  let mm = @mjcf.mass_matrix(m, d) catch { _ => return }
  let bias = @mjcf.rnea_bias(m, d, qvel) catch { _ => return }
  println(
    "[5] Mass Matrix diag(M(q))             = [" +
    fmt_f(mm.get(0, 0)) +
    "," +
    fmt_f(mm.get(1, 1)) +
    "," +
    fmt_f(mm.get(2, 2)) +
    "]",
  )
  println("    RNEA bias C(q,qd)qd + g(q)         = " + j_arr(bias))
  let bad_xml =
    #|<mujoco model="broken">
    #|  <worldbody>
    #|    <body name="b1">
    #|      <inertial pos="0 0 0" mass="1.0" diaginertia="5.0 0.5 0.5"/>
    #|      <joint name="j1" range="45 -45"/>
    #|    </body>
    #|  </worldbody>
    #|  <actuator><motor name="a1" joint="missing_j"/></actuator>
    #|</mujoco>
  let bad_rep = @mjcf.validate(bad_xml, file="broken.xml")
  println(
    "[6] Preflight linter caught " +
    bad_rep.error_count().to_string() +
    " errors on broken.xml:",
  )
  for diag in bad_rep.diagnostics {
    println("    " + diag.format())
  }
}

///|
fn main {
  let args = @env.args()
  if args.length() >= 3 && args[1] == "eval" {
    let xml_src = args[2]
    let qpos_str = if args.length() >= 4 { args[3] } else { "default" }
    let qvel_str = if args.length() >= 5 { args[4] } else { "zero" }
    run_eval(xml_src, qpos_str, qvel_str)
  } else if args.length() >= 3 && args[1] == "lint" {
    run_lint(args[2])
  } else if args.length() >= 3 && args[1] == "canonical" {
    let m = @compiler.compile_xml(args[2]) catch {
      _ => {
        println("ERROR")
        return
      }
    }
    println(@ser.to_canonical_xml(m))
  } else {
    run_demo()
  }
}
