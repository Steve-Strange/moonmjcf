///|
test "top-level @moonmjcf facade end-to-end compile, validate, FK, Jacobian, dynamics, and canonical export" {
  let xml =
    #|<mujoco model="e2e_arm">
    #|  <compiler angle="degree" autolimits="true"/>
    #|  <option gravity="0 0 -9.81"/>
    #|  <worldbody>
    #|    <body name="link1" pos="0 0 1">
    #|      <joint name="j1" type="hinge" axis="0 1 0" range="-90 90" armature="0.05"/>
    #|      <geom type="capsule" fromto="0 0 0 0.5 0 0" size="0.04"/>
    #|      <site name="tip" pos="0.5 0 0"/>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let rep = @moonmjcf.validate(xml)
  assert_true(rep.is_valid())
  let m = @moonmjcf.compile(xml)
  let d = @moonmjcf.forward_kinematics(m, [0.5])
  let j = @moonmjcf.jac_site(m, d, 0)
  assert_eq(j.nv, 1)
  let mm = @moonmjcf.mass_matrix(m, d)
  assert_true(mm.get(0, 0) > 0.05)
  let g = @moonmjcf.gravity_forces(m, d)
  assert_eq(g.length(), 1)
  let canon = @moonmjcf.to_canonical_xml(m)
  let m2 = @moonmjcf.compile(canon)
  assert_eq(m2.nq, m.nq)
  assert_eq(m2.nv, m.nv)
}
