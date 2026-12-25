///|
test "mass_matrix and RNEA satisfy internal Newton-Euler consistency across free + hinge + ball + slide" {
  let xml =
    #|<mujoco model="dyn_check">
    #|  <compiler angle="radian"/>
    #|  <option gravity="0 0 -9.81"/>
    #|  <worldbody>
    #|    <body name="base" pos="0 0 1">
    #|      <freejoint name="root"/>
    #|      <inertial pos="0.05 -0.02 0.03" mass="2.5" diaginertia="0.12 0.15 0.18"/>
    #|      <body name="arm" pos="0.3 0.1 -0.05">
    #|        <joint name="j_hinge" type="hinge" pos="0.05 0 0" axis="0 1 0" armature="0.04"/>
    #|        <inertial pos="0.2 0 0" mass="1.2" diaginertia="0.03 0.04 0.05"/>
    #|        <body name="wrist" pos="0.4 0 0">
    #|          <joint name="j_ball" type="ball" pos="0 0.02 0" armature="0.01"/>
    #|          <inertial pos="0 0 -0.1" mass="0.8" diaginertia="0.01 0.012 0.008"/>
    #|        </body>
    #|      </body>
    #|      <body name="slider" pos="-0.2 0.1 0">
    #|        <joint name="j_slide" type="slide" axis="1 0 0" armature="0.02"/>
    #|        <inertial pos="0 0 0" mass="0.6" diaginertia="0.005 0.005 0.005"/>
    #|      </body>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let m = @compiler.compile_xml(xml)
  let q = m.qpos0.copy()
  let q_f = @m3.Quat::from_euler(@m3.Vec3::new(0.2, -0.3, 0.5), is_degree=false)
  q[3] = q_f.w
  q[4] = q_f.x
  q[5] = q_f.y
  q[6] = q_f.z
  q[7] = 0.65
  let q_b = @m3.Quat::from_axis_angle(@m3.Vec3::new(1.0, 2.0, -1.0), 0.4)
  q[8] = q_b.w
  q[9] = q_b.x
  q[10] = q_b.y
  q[11] = q_b.z
  q[12] = 0.15
  let d = @kin.forward_kinematics(m, q)
  let mm = @dynamics.mass_matrix(m, d)
  // Verify exact symmetry of M(q)
  for i = 0; i < m.nv; i = i + 1 {
    assert_true(mm.get(i, i) > 0.0)
    for j = 0; j < m.nv; j = j + 1 {
      assert_true(@m3.approx_eq(mm.get(i, j), mm.get(j, i), tol=1.0e-12))
    }
  }
  // Verify RNEA linearity in qacc: RNEA(q, qvel, qacc) - RNEA(q, qvel, 0) == M(q) * qacc!
  let qvel = [0.3, -0.2, 0.4, 0.5, -0.3, 0.2, -0.7, 0.4, -0.5, 0.6, 0.25]
  let qacc = [-0.5, 0.8, -0.3, 0.2, -0.6, 0.9, 1.1, -0.4, 0.7, -0.8, 0.35]
  let tau = @dynamics.rnea_inverse_dynamics(m, d, qvel, qacc)
  let bias = @dynamics.rnea_bias(m, d, qvel)
  for i = 0; i < m.nv; i = i + 1 {
    let mut m_qacc = 0.0
    for j = 0; j < m.nv; j = j + 1 {
      m_qacc = m_qacc + mm.get(i, j) * qacc[j]
    }
    assert_true(@m3.approx_eq(tau[i] - bias[i], m_qacc, tol=1.0e-11))
  }
  // Verify gravity z-force on free root equals total_mass * 9.81!
  let g_frc = @dynamics.gravity_forces(m, d)
  assert_true(@m3.approx_eq(g_frc[2], m.total_mass() * 9.81, tol=1.0e-11))
}

///|
test "forward_dynamics matches MuJoCo 4.2.0 qacc with damping, stiffness, springref, and motor ctrl" {
  let xml =
    #|<mujoco model="fd_probe">
    #|  <compiler angle="radian"/>
    #|  <option timestep="0.002" gravity="0 0 -9.81"/>
    #|  <worldbody>
    #|    <body name="b1" pos="0 0 1">
    #|      <joint name="j1" type="hinge" axis="0 1 0" ref="0.1" springref="0.25" stiffness="4.5" damping="0.8" armature="0.05"/>
    #|      <geom type="capsule" fromto="0 0 0 0.5 0 0" size="0.04"/>
    #|      <body name="b2" pos="0.5 0 0">
    #|        <joint name="j2" type="hinge" axis="0 1 0" stiffness="2.0" damping="0.3" armature="0.02"/>
    #|        <geom type="capsule" fromto="0 0 0 0.4 0 0" size="0.03"/>
    #|      </body>
    #|    </body>
    #|  </worldbody>
    #|  <actuator>
    #|    <motor name="m1" joint="j1" gear="2.5"/>
    #|    <motor name="m2" joint="j2" gear="1.5"/>
    #|  </actuator>
    #|</mujoco>
  let m = @compiler.compile_xml(xml)
  let qpos = [0.6, -0.4]
  let qvel = [0.8, -0.5]
  let ctrl = [1.2, -0.7]
  let d = @kin.forward_kinematics(m, qpos)
  let pf = @dynamics.passive_forces(m, d, qvel)
  let af = @dynamics.actuator_forces(m, d, qvel, ctrl)
  let qacc = @dynamics.forward_dynamics(m, d, qvel, ctrl~)
  // Verified directly against DeepMind MuJoCo 4.2.0:
  assert_true(@m3.approx_eq(pf[0], -2.215, tol=1.0e-12))
  assert_true(@m3.approx_eq(pf[1], 0.95, tol=1.0e-12))
  assert_true(@m3.approx_eq(af[0], 3.0, tol=1.0e-12))
  assert_true(@m3.approx_eq(af[1], -1.05, tol=1.0e-12))
  assert_true(@m3.approx_eq(qacc[0], 18.46205529, tol=1.0e-7))
  assert_true(@m3.approx_eq(qacc[1], -11.65919697, tol=1.0e-7))
}

///|
test "RK4 manifold stepper conserves total mechanical energy on undamped double pendulum" {
  let xml =
    #|<mujoco model="double_pendulum">
    #|  <compiler angle="radian"/>
    #|  <option gravity="0 0 -9.81"/>
    #|  <worldbody>
    #|    <body name="link1" pos="0 0 2">
    #|      <joint name="j1" type="hinge" axis="0 1 0"/>
    #|      <geom type="capsule" fromto="0 0 0 0.5 0 0" size="0.03"/>
    #|      <body name="link2" pos="0.5 0 0">
    #|        <joint name="j2" type="hinge" axis="0 1 0"/>
    #|        <geom type="capsule" fromto="0 0 0 0.4 0 0" size="0.025"/>
    #|      </body>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let m = @compiler.compile_xml(xml)
  let mut q = [0.4, -0.5]
  let mut v = [0.0, 0.0]
  let d0 = @kin.forward_kinematics(m, q)
  let e0 = @dynamics.kinetic_energy(m, d0, v) +
    @dynamics.potential_energy(m, d0)
  for _step = 0; _step < 200; _step = _step + 1 {
    let (nq, nv) = @dynamics.step_rk4(m, q, v, 0.005)
    q = nq
    v = nv
  }
  let d1 = @kin.forward_kinematics(m, q)
  let e1 = @dynamics.kinetic_energy(m, d1, v) +
    @dynamics.potential_energy(m, d1)
  assert_true(@m3.approx_eq(e0, e1, tol=1.0e-6))
}
