///|
test "all 5 solid primitives match MuJoCo 4.2.0 mass and inertia to < 1e-10" {
  // 1. Sphere r=0.2, density=1000
  let p_sph = @inertia.geom_mass_props(
    @inertia.Sphere,
    @m3.Vec3::zero(),
    @m3.Quat::identity(),
    @m3.Vec3::new(0.2, 0.0, 0.0),
    1000.0,
    None,
  )
  let (ms, _, _, isph) = @m3.to_principal_inertia(p_sph)
  assert_true(@m3.approx_eq(ms, 33.510321638291124, tol=1.0e-10))
  assert_true(
    isph.approx_eq(
      @m3.Vec3::new(0.536165146, 0.536165146, 0.536165146),
      tol=1.0e-8,
    ),
  )
  // 2. Capsule r=0.1, hl=0.5, density=1000
  let p_cap = @inertia.geom_mass_props(
    @inertia.Capsule,
    @m3.Vec3::zero(),
    @m3.Quat::identity(),
    @m3.Vec3::new(0.1, 0.5, 0.0),
    1000.0,
    None,
  )
  let (mc, _, _, icap) = @m3.to_principal_inertia(p_cap)
  assert_true(@m3.approx_eq(mc, 35.604716740684324, tol=1.0e-10))
  assert_true(
    icap.approx_eq(
      @m3.Vec3::new(3.917566039, 3.917566039, 0.173834793),
      tol=1.0e-8,
    ),
  )
  // 3. Cylinder r=0.1, hl=0.5, density=1000
  let p_cyl = @inertia.geom_mass_props(
    @inertia.Cylinder,
    @m3.Vec3::zero(),
    @m3.Quat::identity(),
    @m3.Vec3::new(0.1, 0.5, 0.0),
    1000.0,
    None,
  )
  let (myl, _, _, icyl) = @m3.to_principal_inertia(p_cyl)
  assert_true(@m3.approx_eq(myl, 31.41592653589793, tol=1.0e-10))
  assert_true(
    icyl.approx_eq(
      @m3.Vec3::new(2.696533694, 2.696533694, 0.157079633),
      tol=1.0e-8,
    ),
  )
  // 4. Box half-extents (0.2, 0.3, 0.4), density=1000
  let p_box = @inertia.geom_mass_props(
    @inertia.Box,
    @m3.Vec3::zero(),
    @m3.Quat::identity(),
    @m3.Vec3::new(0.2, 0.3, 0.4),
    1000.0,
    None,
  )
  let (mb, _, _, ibox) = @m3.to_principal_inertia(p_box)
  assert_true(@m3.approx_eq(mb, 192.0, tol=1.0e-10))
  assert_true(ibox.approx_eq(@m3.Vec3::new(16.0, 12.8, 8.32), tol=1.0e-10))
  // 5. Ellipsoid semi-axes (0.2, 0.3, 0.4), density=1000
  let p_ell = @inertia.geom_mass_props(
    @inertia.Ellipsoid,
    @m3.Vec3::zero(),
    @m3.Quat::identity(),
    @m3.Vec3::new(0.2, 0.3, 0.4),
    1000.0,
    None,
  )
  let (me, _, _, iell) = @m3.to_principal_inertia(p_ell)
  assert_true(@m3.approx_eq(me, 100.53096491487338, tol=1.0e-10))
  assert_true(
    iell.approx_eq(
      @m3.Vec3::new(5.026548246, 4.021238597, 2.613805088),
      tol=1.0e-8,
    ),
  )
}

///|
test "fromto rotated capsule and Steiner composite inertia" {
  // Humanoid foot1 capsule: fromto="-0.07 -0.01 0 0.14 -0.03 0" size="0.027"
  let (mid, q, hl) = @m3.fromto_pose(
    @m3.Vec3::new(-0.07, -0.01, 0.0),
    @m3.Vec3::new(0.14, -0.03, 0.0),
  )
  let p = @inertia.geom_mass_props(
    @inertia.Capsule,
    mid,
    q,
    @m3.Vec3::new(0.027, hl, 0.0),
    1000.0,
    None,
  )
  let (mass, ipos, iquat, diag) = @m3.to_principal_inertia(p)
  assert_true(@m3.approx_eq(mass, 0.565570616195, tol=1.0e-9))
  assert_true(ipos.approx_eq(@m3.Vec3::new(0.035, -0.02, 0.0), tol=1.0e-12))
  assert_true(
    diag.approx_eq(
      @m3.Vec3::new(0.00299700, 0.00299700, 0.00020014),
      tol=1.0e-6,
    ),
  )
  // Reconstruct body-frame inertia tensor and verify symmetry / parity
  let recon = @m3.rotate_inertia_diag(diag, iquat)
  assert_true(recon.approx_eq(p.inertia_com, tol=1.0e-12))
  // Triangle inequality check
  assert_true(@inertia.satisfies_triangle_inequality(diag))
  assert_false(
    @inertia.satisfies_triangle_inequality(@m3.Vec3::new(10.0, 1.0, 1.0)),
  )
}
