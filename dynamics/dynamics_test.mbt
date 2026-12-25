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
