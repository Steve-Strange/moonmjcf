///|
/// Scenario 1: Zero-dependency CI Preflight Linter for Robotics MJCF Asset Repositories.
/// Run with: `moon run examples/ci_linter`
fn main {
  let pr_candidate_xml =
    #|<mujoco model="robot_arm_pr_42">
    #|  <compiler angle="degree" autolimits="true"/>
    #|  <default>
    #|    <default class="arm">
    #|      <joint type="hinge" damping="0.5"/>
    #|    </default>
    #|  </default>
    #|  <worldbody>
    #|    <body name="link1" childclass="arm" quat="2 0 0 0">
    #|      <inertial pos="0 0 0.1" mass="2.0" diaginertia="10.0 1.0 1.0"/>
    #|      <joint name="j1" axis="0 0 1" range="90 -90"/>
    #|      <geom name="g1" type="capsule" fromto="0 0 0 0 0 0.3" size="0.04"/>
    #|    </body>
    #|  </worldbody>
    #|  <actuator>
    #|    <motor name="m1" joint="j1_typo"/>
    #|  </actuator>
    #|  <keyframe>
    #|    <key name="home" qpos="0 0"/>
    #|  </keyframe>
    #|</mujoco>
  let report = @mjcf.validate(pr_candidate_xml, file="robot_arm_pr_42.xml")
  println(
    "Preflight CI Audit -> valid=" +
    report.is_valid().to_string() +
    " errors=" +
    report.error_count().to_string() +
    " warnings=" +
    report.warning_count().to_string(),
  )
  for d in report.diagnostics {
    println("  " + d.format())
  }
}
