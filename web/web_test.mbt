///|
test "web JS bridge inspect_json, lint_json, and canonical_xml work cleanly" {
  let xml =
    #|<mujoco model="web_arm">
    #|  <compiler angle="degree"/>
    #|  <worldbody>
    #|    <body name="b1" pos="0 0 0.5">
    #|      <joint name="j1" type="hinge" axis="0 1 0" range="-90 90"/>
    #|      <geom type="capsule" fromto="0 0 0 0.4 0 0" size="0.04"/>
    #|      <site name="tip" pos="0.4 0 0"/>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let out = @web.inspect_json(xml, "default", "zero")
  assert_true(out.contains("\"ok\":true"))
  assert_true(out.contains("\"jac_target\":\"site:tip\""))
  let lint = @web.lint_json(xml)
  assert_true(lint.contains("\"valid\":true"))
  let canon = @web.canonical_xml(xml)
  assert_true(canon.contains("<mujoco model=\"web_arm\">"))
  let stepped = @web.step_rk4_json(xml, "0.2", "0.0", 0.005, 4)
  assert_true(stepped.contains("\"ok\":true"))
  assert_true(stepped.contains("\"kinetic_energy\":"))
}
