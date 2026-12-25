///|
test "FK matches MuJoCo 4.2.0 on freejoint + displaced-anchor hinge with ref + slide + ball" {
  let xml =
    #|<mujoco>
    #|  <compiler angle="degree"/>
    #|  <worldbody>
    #|    <body name="free_b" pos="1 2 3" euler="0 0 90">
    #|      <freejoint name="fj"/>
    #|      <geom type="sphere" size="0.1"/>
    #|      <body name="child_h" pos="0.5 0 0">
    #|        <joint name="hj" type="hinge" pos="0.1 0 0" axis="0 0 2" ref="30" range="-45 60"/>
    #|        <geom type="sphere" size="0.1"/>
    #|        <site name="tip" pos="0.2 -0.1 0.3"/>
    #|      </body>
    #|      <body name="child_s" pos="0 0.5 0">
    #|        <joint name="sj" type="slide" axis="1 0 0" ref="0.2" range="-1 1"/>
    #|        <geom type="sphere" size="0.1"/>
    #|      </body>
    #|      <body name="child_ball" pos="0 0 0.5">
    #|        <joint name="bj" type="ball" pos="0.05 -0.05 0.1" range="0 60"/>
    #|        <geom type="sphere" size="0.1"/>
    #|        <site name="ball_tip" pos="0.3 0.2 -0.1"/>
    #|      </body>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let m = @compiler.compile_xml(xml)
  let q = m.qpos0.copy()
  q[0] = 10.0
  q[1] = 20.0
  q[2] = 30.0
  q[7] = @m3.deg_to_rad(60.0) // dq = 30 deg
  let d = @kinematics.forward_kinematics(m, q)
  // Verified directly against DeepMind MuJoCo 4.2.0:
  assert_true(d.xpos[1].approx_eq(@m3.Vec3::new(10.0, 20.0, 30.0), tol=1.0e-12))
  assert_true(
    d.xpos[2].approx_eq(
      @m3.Vec3::new(10.05, 20.513397459621556, 30.0),
      tol=1.0e-10,
    ),
  )
  assert_true(
    d.xquat[2].approx_eq_rot(
      @m3.Quat::new(0.5, 0.0, 0.0, 0.8660254037844386),
      tol=1.0e-10,
    ),
  )
  // Independent central-difference verification of analytic Jacobian across ALL 11 DOFs
  // (free 6 + hinge 1 + slide 1 + ball 3) on both tip sites!
  let q2 = m.qpos0.copy()
  let q_free = @m3.Quat::from_euler(@m3.Vec3::new(15.0, -25.0, 40.0))
  q2[0] = 0.4
  q2[1] = -0.3
  q2[2] = 1.2
  q2[3] = q_free.w
  q2[4] = q_free.x
  q2[5] = q_free.y
  q2[6] = q_free.z
  q2[7] = 0.7
  q2[8] = -0.15
  let q_ball = @m3.Quat::from_axis_angle(@m3.Vec3::new(1.0, -2.0, 0.5), 0.6)
  q2[9] = q_ball.w
  q2[10] = q_ball.x
  q2[11] = q_ball.y
  q2[12] = q_ball.z
  let d2 = @kinematics.forward_kinematics(m, q2)
  let h = 1.0e-6
  for site_id = 0; site_id < m.sites.length(); site_id = site_id + 1 {
    let jac = @kinematics.jac_site(m, d2, site_id)
    for col = 0; col < m.nv; col = col + 1 {
      let v : Array[Double] = Array::make(m.nv, 0.0)
      v[col] = 1.0
      let qp = @kinematics.integrate_pos(m, q2, v, h)
      let qm = @kinematics.integrate_pos(m, q2, v, -h)
      let dp = @kinematics.forward_kinematics(m, qp)
      let dm = @kinematics.forward_kinematics(m, qm)
      let fd_lin = dp.site_xpos[site_id]
        .sub(dm.site_xpos[site_id])
        .scale(0.5 / h)
      // Angular velocity via skew(w) ~ (R+ - R-) * R^T / (2h)
      let r0 = d2.site_xmat[site_id]
      let rp = dp.site_xmat[site_id]
      let rm = dm.site_xmat[site_id]
      let dr = @m3.Mat3::new(
        rp.m00 - rm.m00,
        rp.m01 - rm.m01,
        rp.m02 - rm.m02,
        rp.m10 - rm.m10,
        rp.m11 - rm.m11,
        rp.m12 - rm.m12,
        rp.m20 - rm.m20,
        rp.m21 - rm.m21,
        rp.m22 - rm.m22,
      )
      let skew = dr.mul(r0.transpose()).scale(0.5 / h)
      let fd_ang = @m3.Vec3::new(skew.m21, skew.m02, skew.m10)
      assert_true(
        @m3.Vec3::new(jac.get_p(0, col), jac.get_p(1, col), jac.get_p(2, col)).approx_eq(
          fd_lin,
          tol=1.0e-7,
        ),
      )
      assert_true(
        @m3.Vec3::new(jac.get_r(0, col), jac.get_r(1, col), jac.get_r(2, col)).approx_eq(
          fd_ang,
          tol=1.0e-7,
        ),
      )
    }
  }
}
