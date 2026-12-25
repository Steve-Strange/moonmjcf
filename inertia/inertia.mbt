///|
#derive(Eq, Debug)
pub(all) enum PrimitiveKind {
  Plane
  Sphere
  Capsule
  Ellipsoid
  Cylinder
  Box
  Mesh
  Hfield
}

///|
pub fn PrimitiveKind::parse(s : String) -> PrimitiveKind raise {
  match s {
    "plane" => Plane
    "sphere" => Sphere
    "capsule" => Capsule
    "ellipsoid" => Ellipsoid
    "cylinder" => Cylinder
    "box" => Box
    "mesh" => Mesh
    "hfield" => Hfield
    _ => fail("unknown MJCF geom type: " + s)
  }
}

///|
pub fn PrimitiveKind::as_str(self : PrimitiveKind) -> String {
  match self {
    Plane => "plane"
    Sphere => "sphere"
    Capsule => "capsule"
    Ellipsoid => "ellipsoid"
    Cylinder => "cylinder"
    Box => "box"
    Mesh => "mesh"
    Hfield => "hfield"
  }
}

///|
/// Compute solid volume of a MuJoCo primitive geom from its normalized `size` triple.
/// Conventions match MuJoCo 4.2.0 (`user_objects.cc`):
/// - Sphere: `size = (r, _, _)`
/// - Capsule: `size = (r, half_length, _)` (cylinder of height `2*half_length` + two hemispheres of radius `r`)
/// - Cylinder: `size = (r, half_length, _)`
/// - Box: `size = (hx, hy, hz)` (half-extents)
/// - Ellipsoid: `size = (rx, ry, rz)` (semi-axes)
pub fn primitive_volume(kind : PrimitiveKind, size : @m3.Vec3) -> Double {
  match kind {
    Sphere => {
      let r = size.x
      4.0 / 3.0 * @m3.PI * r * r * r
    }
    Capsule => {
      let r = size.x
      let h = 2.0 * size.y
      @m3.PI * r * r * h + 4.0 / 3.0 * @m3.PI * r * r * r
    }
    Cylinder => {
      let r = size.x
      let h = 2.0 * size.y
      @m3.PI * r * r * h
    }
    Box => 8.0 * size.x * size.y * size.z
    Ellipsoid => 4.0 / 3.0 * @m3.PI * size.x * size.y * size.z
    Plane | Mesh | Hfield => 0.0
  }
}

///|
/// Compute local principal diagonal inertia `(Ixx, Iyy, Izz)` about the geom center
/// for a given solid primitive `kind`, normalized `size`, and total `mass`.
/// Matches MuJoCo 4.2.0 analytical formulas (including displaced hemisphere Steiner shift for capsules).
pub fn primitive_local_inertia(
  kind : PrimitiveKind,
  size : @m3.Vec3,
  mass : Double,
) -> @m3.Vec3 {
  if mass <= 0.0 {
    return @m3.Vec3::zero()
  }
  match kind {
    Sphere => {
      let i = 0.4 * mass * size.x * size.x
      @m3.Vec3::new(i, i, i)
    }
    Capsule => {
      let r = size.x
      let hl = size.y
      let h = 2.0 * hl
      let v_cyl = @m3.PI * r * r * h
      let v_sph = 4.0 / 3.0 * @m3.PI * r * r * r
      let v_tot = v_cyl + v_sph
      if v_tot <= 0.0 {
        return @m3.Vec3::zero()
      }
      let m_cyl = mass * (v_cyl / v_tot)
      let m_sph = mass * (v_sph / v_tot)
      let izz = m_cyl * (0.5 * r * r) + m_sph * (0.4 * r * r)
      // Cylinder transverse inertia + two hemispheres shifted by +/- hl with centroid 3r/8 from base
      let ixy_cyl = m_cyl * (3.0 * r * r + h * h) / 12.0
      let ixy_sph = m_sph * (0.4 * r * r + hl * hl + 0.75 * r * hl)
      let ixy = ixy_cyl + ixy_sph
      @m3.Vec3::new(ixy, ixy, izz)
    }
    Cylinder => {
      let r = size.x
      let h = 2.0 * size.y
      let ixy = mass * (3.0 * r * r + h * h) / 12.0
      let izz = 0.5 * mass * r * r
      @m3.Vec3::new(ixy, ixy, izz)
    }
    Box => {
      let sx2 = size.x * size.x
      let sy2 = size.y * size.y
      let sz2 = size.z * size.z
      @m3.Vec3::new(
        mass * (sy2 + sz2) / 3.0,
        mass * (sx2 + sz2) / 3.0,
        mass * (sx2 + sy2) / 3.0,
      )
    }
    Ellipsoid => {
      let sx2 = size.x * size.x
      let sy2 = size.y * size.y
      let sz2 = size.z * size.z
      @m3.Vec3::new(
        mass * (sy2 + sz2) / 5.0,
        mass * (sx2 + sz2) / 5.0,
        mass * (sx2 + sy2) / 5.0,
      )
    }
    Plane | Mesh | Hfield => @m3.Vec3::zero()
  }
}

///|
/// Compute a geom's mass properties expressed in its parent body frame.
/// If `explicit_mass` is `Some(m)`, it overrides `density * volume`.
pub fn geom_mass_props(
  kind : PrimitiveKind,
  pos : @m3.Vec3,
  quat : @m3.Quat,
  size : @m3.Vec3,
  density : Double,
  explicit_mass : Double?,
) -> @m3.BodyMassProps {
  let mass = match explicit_mass {
    Some(m) => m
    None => density * primitive_volume(kind, size)
  }
  if mass <= 0.0 {
    return @m3.BodyMassProps::zero()
  }
  let local_diag = primitive_local_inertia(kind, size, mass)
  let inertia_body = @m3.rotate_inertia_diag(local_diag, quat)
  @m3.BodyMassProps::{ mass, com: pos, inertia_com: inertia_body, }
}

///|
/// Check whether principal inertias `(I0, I1, I2)` satisfy positive definiteness and the
/// rigid-body triangle inequality (`I_a + I_b >= I_c` for all permutations).
pub fn satisfies_triangle_inequality(
  diag : @m3.Vec3,
  tol~ : Double = 1.0e-12,
) -> Bool {
  diag.x > 0.0 &&
  diag.y > 0.0 &&
  diag.z > 0.0 &&
  diag.x + diag.y + tol >= diag.z &&
  diag.y + diag.z + tol >= diag.x &&
  diag.z + diag.x + tol >= diag.y
}

///|
/// Apply MuJoCo's `balanceinertia="true"` repair if triangle inequality is violated:
/// replace `(I0, I1, I2)` by `(s/3, s/3, s/3)` or minimal clamping matching MuJoCo's spirit.
/// MuJoCo clamps any component exceeding the sum of the other two: `I_max = I_a + I_b` or sets
/// balanced `(i0, i1, i2)` when `I0 > I1 + I2` by raising `I1, I2` equally to `(I0 + I1 + I2) / 3`
/// or specifically `I_b = I_c = 0.5 * I_a` — MuJoCo sets all three to `(I0+I1+I2)/3` when violated.
pub fn balance_principal_inertia(diag : @m3.Vec3) -> @m3.Vec3 {
  if satisfies_triangle_inequality(diag) {
    return diag
  }
  let avg = (diag.x + diag.y + diag.z) / 3.0
  let v = if avg > 0.0 { avg } else { 0.0 }
  @m3.Vec3::new(v, v, v)
}

///|
/// Apply MuJoCo `<compiler boundmass="..." boundinertia="..."/>` lower clamps.
pub fn apply_inertia_bounds(
  mass : Double,
  diag : @m3.Vec3,
  boundmass : Double,
  boundinertia : Double,
  balance : Bool,
) -> (Double, @m3.Vec3) {
  let m = if mass < boundmass { boundmass } else { mass }
  let d0 = if diag.x < boundinertia { boundinertia } else { diag.x }
  let d1 = if diag.y < boundinertia { boundinertia } else { diag.y }
  let d2 = if diag.z < boundinertia { boundinertia } else { diag.z }
  let d = @m3.Vec3::new(d0, d1, d2)
  let final_d = if balance { balance_principal_inertia(d) } else { d }
  (m, final_d)
}
