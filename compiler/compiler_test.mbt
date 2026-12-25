///|
test "compile multi-level default cascade, childclass, freejoint bypass, and frame flattening" {
  let xml =
    #|<mujoco model="cascade_test">
    #|  <compiler angle="degree" autolimits="true"/>
    #|  <default>
    #|    <joint damping="0.5" stiffness="10" range="-30 30"/>
    #|    <default class="robot">
    #|      <geom type="capsule" size=".05" density="1000"/>
    #|      <default class="shin">
    #|        <geom fromto="0 0 0 0 0 -.3" size=".049"/>
    #|      </default>
    #|    </default>
    #|  </default>
    #|  <worldbody>
    #|    <body name="torso" pos="0 0 1.282" childclass="robot">
    #|      <freejoint name="root"/>
    #|      <geom name="torso_c" fromto="0 -.07 0 0 .07 0" size=".07"/>
    #|      <geom name="waist_c" fromto="-.01 -.06 -.12 -.01 .06 -.12" size=".06"/>
    #|      <frame pos="0 0 -.2" euler="0 0 90">
    #|        <body name="shin_r" pos=".1 0 0">
    #|          <joint name="knee" axis="0 -1 0" ref="30" range="-90 0"/>
    #|          <geom class="shin"/>
    #|        </body>
    #|      </frame>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let m = @compiler.compile_xml(xml)
  assert_eq(m.bodies.length(), 3)
  assert_eq(m.joints.length(), 2)
  assert_eq(m.nq, 8)
  assert_eq(m.nv, 7)
  // Freejoint bypasses default damping/stiffness/limited
  assert_eq(m.joints[0].joint_type, @model.Free)
  assert_eq(m.joints[0].damping, 0.0)
  assert_eq(m.joints[0].limited, false)
  // Hinge inherits damping=0.5, converts ref=30 deg & range=[-90, 0] deg to radians
  assert_eq(m.joints[1].damping, 0.5)
  assert_eq(m.joints[1].limited, true)
  assert_true(
    @m3.approx_eq(m.joints[1].ref_val, @m3.deg_to_rad(30.0), tol=1.0e-12),
  )
  assert_true(
    @m3.approx_eq(m.joints[1].range_min, @m3.deg_to_rad(-90.0), tol=1.0e-12),
  )
  // Torso mass & inertia matches MuJoCo 4.2.0 humanoid torso exact values!
  // MuJoCo 4.2.0: torso mass=5.853834311188983, ipos=[-0.00386404, 0, -0.04636852], inertia=[0.05127419, 0.03196675, 0.03114934]
  let torso = m.bodies[1]
  assert_true(@m3.approx_eq(torso.mass, 5.853834311188983, tol=1.0e-10))
  assert_true(
    torso.ipos.approx_eq(
      @m3.Vec3::new(-0.00386404, 0.0, -0.04636852),
      tol=1.0e-7,
    ),
  )
  assert_true(
    torso.inertia.approx_eq(
      @m3.Vec3::new(0.05127419, 0.03196675, 0.03114934),
      tol=1.0e-7,
    ),
  )
  // Frame transform composed onto shin_r: pos = (0,0,-0.2) + Rz(90)*(0.1,0,0) = (0, 0.1, -0.2)
  let shin = m.bodies[2]
  assert_true(shin.pos.approx_eq(@m3.Vec3::new(0.0, 0.1, -0.2), tol=1.0e-12))
  assert_true(@m3.approx_eq(shin.mass, 2.755696167184, tol=1.0e-9))
}

///|
test "compile rejects coordinate=global and nested freejoint" {
  let r1 : Result[@model.MjModel, @compiler.CompileError] = Ok(
    @compiler.compile_xml(
      "<mujoco><compiler coordinate=\"global\"/><worldbody/></mujoco>",
    ),
  ) catch {
    e => Err(e)
  }
  assert_true(r1 is Err(@compiler.InvalidConfig(_, _)))
  let r2 : Result[@model.MjModel, @compiler.CompileError] = Ok(
    @compiler.compile_xml(
      "<mujoco><worldbody><body name=\"a\"><body name=\"b\"><freejoint/></body></body></worldbody></mujoco>",
    ),
  ) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@compiler.InvalidTopology(_, _)))
}
