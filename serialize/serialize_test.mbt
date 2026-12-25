///|
test "canonical XML serialization is idempotent and preserves compiled semantics" {
  let xml =
    #|<mujoco model="rt_demo">
    #|  <compiler angle="degree" autolimits="true"/>
    #|  <default>
    #|    <joint damping="0.3" range="-45 60"/>
    #|    <default class="link">
    #|      <geom type="capsule" size="0.04"/>
    #|    </default>
    #|  </default>
    #|  <worldbody>
    #|    <body name="base" pos="0 0 0.5" euler="0 0 90" childclass="link">
    #|      <freejoint name="root"/>
    #|      <geom name="g0" fromto="0 0 0 0 0 0.3"/>
    #|      <body name="arm" pos="0.2 0 0.3">
    #|        <joint name="j1" axis="0 1 0" ref="15"/>
    #|        <geom name="g1" fromto="0 0 0 0.4 0 0"/>
    #|        <site name="ee" pos="0.4 0 0"/>
    #|      </body>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let m1 = @compiler.compile_xml(xml)
  let c1 = @serialize.to_canonical_xml(m1)
  let m2 = @compiler.compile_xml(c1)
  let c2 = @serialize.to_canonical_xml(m2)
  // Exact idempotence
  assert_eq(c1, c2)
  // Semantic equivalence on FK & mass
  let d1 = @kin.forward_kinematics_default(m1)
  let d2 = @kin.forward_kinematics_default(m2)
  assert_true(@m3.approx_eq(m1.total_mass(), m2.total_mass(), tol=1.0e-12))
  assert_true(d1.site_xpos[0].approx_eq(d2.site_xpos[0], tol=1.0e-12))
  let j = @serialize.to_summary_json(m1, data=d1)
  assert_true(j.contains("\"model\":\"rt_demo\""))
  assert_true(j.contains("\"nq\":8"))
}
