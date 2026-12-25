///|
test "lint_xml catches inertia triangle inequality, dangling refs, duplicate names, and bad keyframe" {
  let bad_xml =
    #|<mujoco model="faulty">
    #|  <worldbody>
    #|    <body name="link1" childclass="no_such_class">
    #|      <inertial pos="0 0 0" mass="2.0" diaginertia="10.0 1.0 1.0"/>
    #|      <joint name="j1" type="hinge" axis="0 0 1" range="30 -30"/>
    #|      <geom name="g1" type="sphere" size="0.1" material="missing_mat"/>
    #|    </body>
    #|    <body name="link1" pos="1 0 0">
    #|      <geom type="sphere" size="0.1"/>
    #|    </body>
    #|  </worldbody>
    #|  <actuator>
    #|    <motor name="m1" joint="ghost_joint"/>
    #|  </actuator>
    #|  <keyframe>
    #|    <key name="k0" qpos="0 0 0"/>
    #|  </keyframe>
    #|</mujoco>
  let rep = @validate.lint_xml(bad_xml, file="faulty.xml")
  assert_false(rep.is_valid())
  let codes : Array[String] = []
  for d in rep.diagnostics {
    codes.push(d.code)
  }
  assert_true(codes.contains("MJ006")) // triangle inequality
  assert_true(codes.contains("MJ008")) // inverted range
  assert_true(codes.contains("MJ009")) // duplicate body name
  assert_true(codes.contains("MJ010")) // undefined class/material/joint
  assert_true(codes.contains("MJ011")) // keyframe qpos length mismatch
}

///|
test "lint_xml accepts clean valid robot model with zero errors" {
  let good_xml =
    #|<mujoco model="clean_arm">
    #|  <compiler angle="radian" autolimits="true"/>
    #|  <worldbody>
    #|    <body name="base" pos="0 0 0.5">
    #|      <joint name="j1" type="hinge" axis="0 0 1" range="-1.5 1.5"/>
    #|      <geom name="g1" type="capsule" fromto="0 0 0 0 0 0.4" size="0.05"/>
    #|      <site name="tip" pos="0 0 0.4"/>
    #|    </body>
    #|  </worldbody>
    #|  <actuator>
    #|    <motor name="m1" joint="j1"/>
    #|  </actuator>
    #|  <keyframe>
    #|    <key name="home" qpos="0.25"/>
    #|  </keyframe>
    #|</mujoco>
  let rep = @validate.lint_xml(good_xml)
  assert_true(rep.is_valid())
  assert_eq(rep.error_count(), 0)
}
