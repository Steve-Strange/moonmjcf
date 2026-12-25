///|
test "euler sequences match MuJoCo 4.2.0 ground truth" {
  let angles = @math3d.Vec3::new(30.0, 45.0, 60.0)
  // Verified directly against DeepMind mujoco 4.2.0:
  let q_xyz = @math3d.Quat::from_euler(angles, seq="xyz", is_degree=true)
  assert_true(
    q_xyz.approx_eq_rot(
      @math3d.Quat::new(0.72331741, 0.39190384, 0.20056212, 0.53197570),
      tol=1.0e-7,
    ),
  )
  let q_cap_xyz = @math3d.Quat::from_euler(angles, seq="XYZ", is_degree=true)
  assert_true(
    q_cap_xyz.approx_eq_rot(
      @math3d.Quat::new(0.82236317, 0.02226003, 0.43967974, 0.36042341),
      tol=1.0e-7,
    ),
  )
  let q_zyx = @math3d.Quat::from_euler(angles, seq="zyx", is_degree=true)
  assert_true(
    q_zyx.approx_eq_rot(
      @math3d.Quat::new(0.82236317, 0.36042341, 0.43967974, 0.02226003),
      tol=1.0e-7,
    ),
  )
  let q_cap_zyx = @math3d.Quat::from_euler(angles, seq="ZYX", is_degree=true)
  assert_true(
    q_cap_zyx.approx_eq_rot(
      @math3d.Quat::new(0.72331741, 0.53197570, 0.20056212, 0.39190384),
      tol=1.0e-7,
    ),
  )
}

///|
test "axisangle, xyaxes, zaxis, and fromto match MuJoCo 4.2.0" {
  // axisangle="1 2 3 60" (deg)
  let q_aa = @math3d.Quat::from_axis_angle(
    @math3d.Vec3::new(1.0, 2.0, 3.0),
    @math3d.deg_to_rad(60.0),
  )
  assert_true(
    q_aa.approx_eq_rot(
      @math3d.Quat::new(0.86602540, 0.13363062, 0.26726124, 0.40089186),
      tol=1.0e-7,
    ),
  )
  // xyaxes="0 -1 0 1 0 2"
  let q_xy = @math3d.Quat::from_xyaxes(
    @math3d.Vec3::new(0.0, -1.0, 0.0),
    @math3d.Vec3::new(1.0, 0.0, 2.0),
  )
  assert_true(
    q_xy.approx_eq_rot(
      @math3d.Quat::new(0.60150096, 0.37174803, -0.37174803, -0.60150096),
      tol=1.0e-7,
    ),
  )
  // zaxis="0 1 0" and 180-deg flip zaxis="0 0 -1"
  let q_zy = @math3d.Quat::from_zaxis(@math3d.Vec3::new(0.0, 1.0, 0.0))
  assert_true(
    q_zy.approx_eq_rot(
      @math3d.Quat::new(0.70710678, -0.70710678, 0.0, 0.0),
      tol=1.0e-7,
    ),
  )
  let q_zneg = @math3d.Quat::from_zaxis(@math3d.Vec3::new(0.0, 0.0, -1.0))
  assert_true(
    q_zneg.approx_eq_rot(@math3d.Quat::new(0.0, 1.0, 0.0, 0.0), tol=1.0e-12),
  )
  // fromto="0 0 0 0 0 -0.3" (humanoid shin) -> midpoint (0,0,-0.15), quat identity, half-len 0.15
  let (mid1, q1, hl1) = @math3d.fromto_pose(
    @math3d.Vec3::new(0.0, 0.0, 0.0),
    @math3d.Vec3::new(0.0, 0.0, -0.3),
  )
  assert_true(mid1.approx_eq(@math3d.Vec3::new(0.0, 0.0, -0.15), tol=1.0e-12))
  assert_true(q1.approx_eq_rot(@math3d.Quat::identity(), tol=1.0e-12))
  assert_true(@math3d.approx_eq(hl1, 0.15, tol=1.0e-12))
  // fromto="-0.07 -0.01 0 0.14 -0.03 0" (humanoid foot1)
  let (mid2, q2, hl2) = @math3d.fromto_pose(
    @math3d.Vec3::new(-0.07, -0.01, 0.0),
    @math3d.Vec3::new(0.14, -0.03, 0.0),
  )
  assert_true(mid2.approx_eq(@math3d.Vec3::new(0.035, -0.02, 0.0), tol=1.0e-12))
  assert_true(
    q2.approx_eq_rot(
      @math3d.Quat::new(0.70710678, -0.06704015, -0.7039216, 0.0),
      tol=1.0e-7,
    ),
  )
  assert_true(@math3d.approx_eq(hl2, 0.10547511554864493, tol=1.0e-10))
}

///|
test "jacobi_eigen_sym3 matches MuJoCo fullinertia diagonalization" {
  let sym = @math3d.Mat3::from_symmetric(0.4, 0.5, 0.6, 0.05, -0.02, 0.03)
  let eig = @math3d.jacobi_eigen_sym3(sym)
  // MuJoCo 4.2.0: inertia=[0.60850051, 0.51625315, 0.37524634]
  assert_true(
    eig.values.approx_eq(
      @math3d.Vec3::new(0.60850051, 0.51625315, 0.37524634),
      tol=1.0e-7,
    ),
  )
  assert_true(@math3d.approx_eq(eig.vectors.det(), 1.0, tol=1.0e-12))
  // Reconstruction R * diag(values) * R^T == sym
  let recon = @math3d.rotate_inertia_diag(eig.values, eig.quat)
  assert_true(recon.approx_eq(sym, tol=1.0e-12))
}

///|
test "transform compose and inverse round-trip" {
  let t1 = @math3d.Transform::new(
    @math3d.Vec3::new(1.5, -2.0, 0.75),
    @math3d.Quat::from_euler(@math3d.Vec3::new(25.0, -40.0, 70.0)),
  )
  let t2 = @math3d.Transform::new(
    @math3d.Vec3::new(-0.3, 0.9, 1.2),
    @math3d.Quat::from_axis_angle(@math3d.Vec3::new(1.0, 1.0, 0.0), 1.1),
  )
  let composed = t1.compose(t2)
  let back = composed.compose(t2.inverse())
  assert_true(back.pos.approx_eq(t1.pos, tol=1.0e-12))
  assert_true(back.quat.approx_eq_rot(t1.quat, tol=1.0e-12))
  let p = @math3d.Vec3::new(0.4, -1.1, 2.3)
  let p_world = composed.apply_point(p)
  let p_back = composed.inverse().apply_point(p_world)
  assert_true(p_back.approx_eq(p, tol=1.0e-12))
}
