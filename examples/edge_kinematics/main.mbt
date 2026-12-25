///|
/// Scenario 2: Zero-C++-Runtime Edge / WebAssembly Kinematics, Jacobian, & Dynamics Evaluator.
/// Run with: `moon run examples/edge_kinematics`
fn main {
  let arm_xml =
    #|<mujoco model="planar_3dof_arm">
    #|  <compiler angle="radian"/>
    #|  <option gravity="0 0 -9.81"/>
    #|  <worldbody>
    #|    <body name="link1" pos="0 0 0.5">
    #|      <joint name="q1" type="hinge" axis="0 1 0" armature="0.02"/>
    #|      <geom type="capsule" fromto="0 0 0 0.4 0 0" size="0.035"/>
    #|      <body name="link2" pos="0.4 0 0">
    #|        <joint name="q2" type="hinge" axis="0 1 0" armature="0.01"/>
    #|        <geom type="capsule" fromto="0 0 0 0.35 0 0" size="0.03"/>
    #|        <body name="ee_body" pos="0.35 0 0">
    #|          <joint name="q3" type="hinge" axis="0 1 0" armature="0.005"/>
    #|          <geom type="sphere" size="0.04"/>
    #|          <site name="tool_tip" pos="0.05 0 0"/>
    #|        </body>
    #|      </body>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let m = @mjcf.compile(arm_xml) catch {
    _ => {
      println("compile error")
      return
    }
  }
  let q = [0.4, -0.7, 0.3]
  let qd = [0.5, -0.4, 0.8]
  let data = @mjcf.forward_kinematics(m, q) catch { _ => return }
  let tip_id = m.site_id("tool_tip").unwrap()
  let tip = data.site_xpos[tip_id]
  let jac = @mjcf.jac_site(m, data, tip_id) catch { _ => return }
  let mm = @mjcf.mass_matrix(m, data) catch { _ => return }
  let bias = @mjcf.rnea_bias(m, data, qd) catch { _ => return }
  println("Model: " + m.name + " (mass=" + m.total_mass().to_string() + " kg)")
  println(
    "tool_tip pos = (" +
    tip.x.to_string() +
    ", " +
    tip.y.to_string() +
    ", " +
    tip.z.to_string() +
    ")",
  )
  println(
    "jacp[0,*] = " +
    jac.get_p(0, 0).to_string() +
    ", " +
    jac.get_p(0, 1).to_string() +
    ", " +
    jac.get_p(0, 2).to_string(),
  )
  println(
    "M(q) diag = " +
    mm.get(0, 0).to_string() +
    ", " +
    mm.get(1, 1).to_string() +
    ", " +
    mm.get(2, 2).to_string(),
  )
  println(
    "RNEA bias = " +
    bias[0].to_string() +
    ", " +
    bias[1].to_string() +
    ", " +
    bias[2].to_string(),
  )
}
