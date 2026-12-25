///|
pub const PI : Double = 3.14159265358979323846

///|
pub const DEG2RAD : Double = 0.01745329251994329577

///|
pub const RAD2DEG : Double = 57.2957795130823208768

///|
pub fn deg_to_rad(deg : Double) -> Double {
  deg * DEG2RAD
}

///|
pub fn rad_to_deg(rad : Double) -> Double {
  rad * RAD2DEG
}

///|
pub fn abs_d(x : Double) -> Double {
  if x < 0.0 {
    -x
  } else {
    x
  }
}

///|
pub fn approx_eq(a : Double, b : Double, tol~ : Double = 1.0e-10) -> Bool {
  abs_d(a - b) <= tol
}

///|
pub fn sin_cr(x : Double) -> Double {
  @cr.sin(x)
}

///|
pub fn cos_cr(x : Double) -> Double {
  @cr.cos(x)
}

///|
pub fn atan2_cr(y : Double, x : Double) -> Double {
  @cr.atan2(y, x)
}

///|
pub fn acos_cr(x : Double) -> Double {
  let clamped = if x > 1.0 { 1.0 } else if x < -1.0 { -1.0 } else { x }
  @cr.acos(clamped)
}

// ============================================================================
// Vec3
// ============================================================================

///|
#derive(Eq, Debug)
pub struct Vec3 {
  x : Double
  y : Double
  z : Double
}

///|
pub fn Vec3::new(x : Double, y : Double, z : Double) -> Vec3 {
  { x, y, z, }
}

///|
pub fn Vec3::zero() -> Vec3 {
  { x: 0.0, y: 0.0, z: 0.0, }
}

///|
pub fn Vec3::unit_x() -> Vec3 {
  { x: 1.0, y: 0.0, z: 0.0, }
}

///|
pub fn Vec3::unit_y() -> Vec3 {
  { x: 0.0, y: 1.0, z: 0.0, }
}

///|
pub fn Vec3::unit_z() -> Vec3 {
  { x: 0.0, y: 0.0, z: 1.0, }
}

///|
pub fn Vec3::add(self : Vec3, other : Vec3) -> Vec3 {
  { x: self.x + other.x, y: self.y + other.y, z: self.z + other.z, }
}

///|
pub fn Vec3::sub(self : Vec3, other : Vec3) -> Vec3 {
  { x: self.x - other.x, y: self.y - other.y, z: self.z - other.z, }
}

///|
pub fn Vec3::neg(self : Vec3) -> Vec3 {
  { x: -self.x, y: -self.y, z: -self.z, }
}

///|
pub fn Vec3::scale(self : Vec3, s : Double) -> Vec3 {
  { x: self.x * s, y: self.y * s, z: self.z * s, }
}

///|
pub fn Vec3::dot(self : Vec3, other : Vec3) -> Double {
  self.x * other.x + self.y * other.y + self.z * other.z
}

///|
pub fn Vec3::cross(self : Vec3, other : Vec3) -> Vec3 {
  {
    x: self.y * other.z - self.z * other.y,
    y: self.z * other.x - self.x * other.z,
    z: self.x * other.y - self.y * other.x,
  }
}

///|
pub fn Vec3::norm_sq(self : Vec3) -> Double {
  self.dot(self)
}

///|
pub fn Vec3::norm(self : Vec3) -> Double {
  self.norm_sq().sqrt()
}

///|
pub fn Vec3::normalize(self : Vec3) -> Vec3 {
  let n = self.norm()
  if n < 1.0e-15 {
    Vec3::zero()
  } else {
    self.scale(1.0 / n)
  }
}

///|
pub fn Vec3::approx_eq(
  self : Vec3,
  other : Vec3,
  tol~ : Double = 1.0e-10,
) -> Bool {
  abs_d(self.x - other.x) <= tol &&
  abs_d(self.y - other.y) <= tol &&
  abs_d(self.z - other.z) <= tol
}

///|
pub fn Vec3::is_finite(self : Vec3) -> Bool {
  !self.x.is_nan() &&
  !self.y.is_nan() &&
  !self.z.is_nan() &&
  !self.x.is_inf() &&
  !self.y.is_inf() &&
  !self.z.is_inf()
}

///|
pub fn Vec3::to_array(self : Vec3) -> Array[Double] {
  [self.x, self.y, self.z]
}

// ============================================================================
// Mat3 (row-major 3x3 matrix)
// ============================================================================

///|
#derive(Eq, Debug)
pub struct Mat3 {
  m00 : Double
  m01 : Double
  m02 : Double
  m10 : Double
  m11 : Double
  m12 : Double
  m20 : Double
  m21 : Double
  m22 : Double
}

///|
pub fn Mat3::new(
  m00 : Double,
  m01 : Double,
  m02 : Double,
  m10 : Double,
  m11 : Double,
  m12 : Double,
  m20 : Double,
  m21 : Double,
  m22 : Double,
) -> Mat3 {
  { m00, m01, m02, m10, m11, m12, m20, m21, m22, }
}

///|
pub fn Mat3::zero() -> Mat3 {
  Mat3::new(0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0)
}

///|
pub fn Mat3::identity() -> Mat3 {
  Mat3::new(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0)
}

///|
pub fn Mat3::diag(d : Vec3) -> Mat3 {
  Mat3::new(d.x, 0.0, 0.0, 0.0, d.y, 0.0, 0.0, 0.0, d.z)
}

///|
pub fn Mat3::from_cols(c0 : Vec3, c1 : Vec3, c2 : Vec3) -> Mat3 {
  Mat3::new(c0.x, c1.x, c2.x, c0.y, c1.y, c2.y, c0.z, c1.z, c2.z)
}

///|
pub fn Mat3::from_symmetric(
  ixx : Double,
  iyy : Double,
  izz : Double,
  ixy : Double,
  ixz : Double,
  iyz : Double,
) -> Mat3 {
  Mat3::new(ixx, ixy, ixz, ixy, iyy, iyz, ixz, iyz, izz)
}

///|
pub fn Mat3::skew(v : Vec3) -> Mat3 {
  Mat3::new(0.0, -v.z, v.y, v.z, 0.0, -v.x, -v.y, v.x, 0.0)
}

///|
pub fn Mat3::add(self : Mat3, o : Mat3) -> Mat3 {
  Mat3::new(
    self.m00 + o.m00,
    self.m01 + o.m01,
    self.m02 + o.m02,
    self.m10 + o.m10,
    self.m11 + o.m11,
    self.m12 + o.m12,
    self.m20 + o.m20,
    self.m21 + o.m21,
    self.m22 + o.m22,
  )
}

///|
pub fn Mat3::scale(self : Mat3, s : Double) -> Mat3 {
  Mat3::new(
    self.m00 * s,
    self.m01 * s,
    self.m02 * s,
    self.m10 * s,
    self.m11 * s,
    self.m12 * s,
    self.m20 * s,
    self.m21 * s,
    self.m22 * s,
  )
}

///|
pub fn Mat3::transpose(self : Mat3) -> Mat3 {
  Mat3::new(
    self.m00,
    self.m10,
    self.m20,
    self.m01,
    self.m11,
    self.m21,
    self.m02,
    self.m12,
    self.m22,
  )
}

///|
pub fn Mat3::mul(self : Mat3, b : Mat3) -> Mat3 {
  Mat3::new(
    self.m00 * b.m00 + self.m01 * b.m10 + self.m02 * b.m20,
    self.m00 * b.m01 + self.m01 * b.m11 + self.m02 * b.m21,
    self.m00 * b.m02 + self.m01 * b.m12 + self.m02 * b.m22,
    self.m10 * b.m00 + self.m11 * b.m10 + self.m12 * b.m20,
    self.m10 * b.m01 + self.m11 * b.m11 + self.m12 * b.m21,
    self.m10 * b.m02 + self.m11 * b.m12 + self.m12 * b.m22,
    self.m20 * b.m00 + self.m21 * b.m10 + self.m22 * b.m20,
    self.m20 * b.m01 + self.m21 * b.m11 + self.m22 * b.m21,
    self.m20 * b.m02 + self.m21 * b.m12 + self.m22 * b.m22,
  )
}

///|
pub fn Mat3::mul_vec(self : Mat3, v : Vec3) -> Vec3 {
  {
    x: self.m00 * v.x + self.m01 * v.y + self.m02 * v.z,
    y: self.m10 * v.x + self.m11 * v.y + self.m12 * v.z,
    z: self.m20 * v.x + self.m21 * v.y + self.m22 * v.z,
  }
}

///|
pub fn Mat3::det(self : Mat3) -> Double {
  self.m00 * (self.m11 * self.m22 - self.m12 * self.m21) -
  self.m01 * (self.m10 * self.m22 - self.m12 * self.m20) +
  self.m02 * (self.m10 * self.m21 - self.m11 * self.m20)
}

///|
pub fn Mat3::trace(self : Mat3) -> Double {
  self.m00 + self.m11 + self.m22
}

///|
pub fn Mat3::to_array(self : Mat3) -> Array[Double] {
  [
    self.m00,
    self.m01,
    self.m02,
    self.m10,
    self.m11,
    self.m12,
    self.m20,
    self.m21,
    self.m22,
  ]
}

///|
pub fn Mat3::approx_eq(self : Mat3, o : Mat3, tol~ : Double = 1.0e-10) -> Bool {
  let a = self.to_array()
  let b = o.to_array()
  for i = 0; i < 9; i = i + 1 {
    if abs_d(a[i] - b[i]) > tol {
      return false
    }
  }
  true
}

// ============================================================================
// Quat (MuJoCo scalar-first convention: w, x, y, z)
// ============================================================================

///|
#derive(Eq, Debug)
pub struct Quat {
  w : Double
  x : Double
  y : Double
  z : Double
}

///|
pub fn Quat::new(w : Double, x : Double, y : Double, z : Double) -> Quat {
  { w, x, y, z, }
}

///|
pub fn Quat::identity() -> Quat {
  { w: 1.0, x: 0.0, y: 0.0, z: 0.0, }
}

///|
pub fn Quat::norm_sq(self : Quat) -> Double {
  self.w * self.w + self.x * self.x + self.y * self.y + self.z * self.z
}

///|
pub fn Quat::norm(self : Quat) -> Double {
  self.norm_sq().sqrt()
}

///|
pub fn Quat::normalize(self : Quat) -> Quat {
  let n = self.norm()
  if n < 1.0e-15 {
    Quat::identity()
  } else {
    { w: self.w / n, x: self.x / n, y: self.y / n, z: self.z / n, }
  }
}

///|
pub fn Quat::canonical(self : Quat) -> Quat {
  let q = self.normalize()
  if q.w < 0.0 {
    { w: -q.w, x: -q.x, y: -q.y, z: -q.z, }
  } else {
    q
  }
}

///|
pub fn Quat::conj(self : Quat) -> Quat {
  { w: self.w, x: -self.x, y: -self.y, z: -self.z, }
}

///|
pub fn Quat::mul(self : Quat, b : Quat) -> Quat {
  {
    w: self.w * b.w - self.x * b.x - self.y * b.y - self.z * b.z,
    x: self.w * b.x + self.x * b.w + self.y * b.z - self.z * b.y,
    y: self.w * b.y - self.x * b.z + self.y * b.w + self.z * b.x,
    z: self.w * b.z + self.x * b.y - self.y * b.x + self.z * b.w,
  }
}

///|
pub fn Quat::rotate_vec(self : Quat, v : Vec3) -> Vec3 {
  let qv = Vec3::new(self.x, self.y, self.z)
  let t = qv.cross(v).scale(2.0)
  v.add(t.scale(self.w)).add(qv.cross(t))
}

///|
pub fn Quat::to_mat3(self : Quat) -> Mat3 {
  let q = self.normalize()
  let w = q.w
  let x = q.x
  let y = q.y
  let z = q.z
  let xx = x * x
  let yy = y * y
  let zz = z * z
  let xy = x * y
  let xz = x * z
  let yz = y * z
  let wx = w * x
  let wy = w * y
  let wz = w * z
  Mat3::new(
    1.0 - 2.0 * (yy + zz),
    2.0 * (xy - wz),
    2.0 * (xz + wy),
    2.0 * (xy + wz),
    1.0 - 2.0 * (xx + zz),
    2.0 * (yz - wx),
    2.0 * (xz - wy),
    2.0 * (yz + wx),
    1.0 - 2.0 * (xx + yy),
  )
}

///|
/// Shepperd's method matching MuJoCo mju_mat2Quat.
pub fn Quat::from_mat3(m : Mat3) -> Quat {
  let tr = m.m00 + m.m11 + m.m22
  let q = if tr > 0.0 {
    let s = (tr + 1.0).sqrt() * 2.0
    Quat::new(
      0.25 * s,
      (m.m21 - m.m12) / s,
      (m.m02 - m.m20) / s,
      (m.m10 - m.m01) / s,
    )
  } else if m.m00 >= m.m11 && m.m00 >= m.m22 {
    let s = (1.0 + m.m00 - m.m11 - m.m22).sqrt() * 2.0
    Quat::new(
      (m.m21 - m.m12) / s,
      0.25 * s,
      (m.m01 + m.m10) / s,
      (m.m02 + m.m20) / s,
    )
  } else if m.m11 >= m.m22 {
    let s = (1.0 + m.m11 - m.m00 - m.m22).sqrt() * 2.0
    Quat::new(
      (m.m02 - m.m20) / s,
      (m.m01 + m.m10) / s,
      0.25 * s,
      (m.m12 + m.m21) / s,
    )
  } else {
    let s = (1.0 + m.m22 - m.m00 - m.m11).sqrt() * 2.0
    Quat::new(
      (m.m10 - m.m01) / s,
      (m.m02 + m.m20) / s,
      (m.m12 + m.m21) / s,
      0.25 * s,
    )
  }
  q.normalize()
}

///|
/// MuJoCo axisangle="ax ay az angle" (angle already in radians).
pub fn Quat::from_axis_angle(axis : Vec3, angle_rad : Double) -> Quat {
  let n = axis.norm()
  if n < 1.0e-15 {
    return Quat::identity()
  }
  let u = axis.scale(1.0 / n)
  let half = 0.5 * angle_rad
  let s = sin_cr(half)
  let c = cos_cr(half)
  Quat::new(c, u.x * s, u.y * s, u.z * s).normalize()
}

///|
/// MuJoCo Euler angles respecting 3-char `eulerseq` (lowercase=intrinsic right-mul,
/// uppercase=extrinsic left-mul) and `is_degree`.
pub fn Quat::from_euler(
  angles : Vec3,
  seq~ : String = "xyz",
  is_degree~ : Bool = true,
) -> Quat raise {
  let chars = seq.to_array()
  if chars.length() != 3 {
    fail("invalid eulerseq length: " + seq)
  }
  let vals = [angles.x, angles.y, angles.z]
  let mut q = Quat::identity()
  for i = 0; i < 3; i = i + 1 {
    let ch = chars[i]
    let rad = if is_degree { deg_to_rad(vals[i]) } else { vals[i] }
    let (axis, extrinsic) = match ch {
      'x' => (Vec3::unit_x(), false)
      'y' => (Vec3::unit_y(), false)
      'z' => (Vec3::unit_z(), false)
      'X' => (Vec3::unit_x(), true)
      'Y' => (Vec3::unit_y(), true)
      'Z' => (Vec3::unit_z(), true)
      _ => fail("invalid eulerseq character in: " + seq)
    }
    let qi = Quat::from_axis_angle(axis, rad)
    q = if extrinsic { qi.mul(q) } else { q.mul(qi) }
  }
  q.normalize()
}

///|
/// MuJoCo xyaxes="x1 x2 x3 y1 y2 y3": Gram-Schmidt orthonormalization of X and Y, Z = X x Y.
pub fn Quat::from_xyaxes(x_raw : Vec3, y_raw : Vec3) -> Quat raise {
  let xn = x_raw.norm()
  if xn < 1.0e-15 {
    fail("xyaxes X vector cannot be zero")
  }
  let x = x_raw.scale(1.0 / xn)
  let y_orth = y_raw.sub(x.scale(y_raw.dot(x)))
  let yn = y_orth.norm()
  if yn < 1.0e-15 {
    fail("xyaxes Y vector cannot be collinear with X")
  }
  let y = y_orth.scale(1.0 / yn)
  let z = x.cross(y)
  Quat::from_mat3(Mat3::from_cols(x, y, z))
}

///|
/// MuJoCo zaxis="zx zy zz": minimal rotation mapping +Z to normalize(zaxis) (matches mju_quatZ2Vec).
pub fn Quat::from_zaxis(z_raw : Vec3) -> Quat {
  let zn = z_raw.norm()
  if zn < 1.0e-15 {
    return Quat::identity()
  }
  let v = z_raw.scale(1.0 / zn)
  let z0 = Vec3::unit_z()
  let axis = z0.cross(v)
  let sin_sq = axis.norm_sq()
  let cos_a = z0.dot(v)
  if sin_sq < 1.0e-14 {
    if cos_a >= 0.0 {
      Quat::identity()
    } else {
      // 180 degree rotation about +X axis (matches MuJoCo mju_quatZ2Vec)
      Quat::from_axis_angle(Vec3::unit_x(), PI)
    }
  } else {
    let angle = atan2_cr(sin_sq.sqrt(), cos_a)
    Quat::from_axis_angle(axis, angle)
  }
}

///|
/// MuJoCo fromto="x1 y1 z1 x2 y2 z2" synthesis for capsules, cylinders, boxes, and ellipsoids.
/// MuJoCo places the geom at the midpoint and orients +Z along (p1 - p2) (verified against MuJoCo 4.2.0).
pub fn fromto_pose(p1 : Vec3, p2 : Vec3) -> (Vec3, Quat, Double) raise {
  let diff = p1.sub(p2)
  let length = diff.norm()
  if length < 1.0e-12 {
    fail("fromto endpoints cannot coincide")
  }
  let mid = p1.add(p2).scale(0.5)
  let quat = Quat::from_zaxis(diff)
  (mid, quat, 0.5 * length)
}

///|
/// Rotation equivalence tolerant to quaternion double cover (q and -q represent the same rotation).
pub fn Quat::approx_eq_rot(
  self : Quat,
  other : Quat,
  tol~ : Double = 1.0e-10,
) -> Bool {
  let a = self.normalize()
  let b = other.normalize()
  let same = abs_d(a.w - b.w) <= tol &&
    abs_d(a.x - b.x) <= tol &&
    abs_d(a.y - b.y) <= tol &&
    abs_d(a.z - b.z) <= tol
  let neg = abs_d(a.w + b.w) <= tol &&
    abs_d(a.x + b.x) <= tol &&
    abs_d(a.y + b.y) <= tol &&
    abs_d(a.z + b.z) <= tol
  same || neg
}

///|
pub fn Quat::to_array(self : Quat) -> Array[Double] {
  [self.w, self.x, self.y, self.z]
}

// ============================================================================
// Transform (SE(3) rigid body pose)
// ============================================================================

///|
#derive(Eq, Debug)
pub struct Transform {
  pos : Vec3
  quat : Quat
}

///|
pub fn Transform::new(pos : Vec3, quat : Quat) -> Transform {
  { pos, quat: quat.normalize(), }
}

///|
pub fn Transform::identity() -> Transform {
  { pos: Vec3::zero(), quat: Quat::identity(), }
}

///|
pub fn Transform::compose(self : Transform, child : Transform) -> Transform {
  {
    pos: self.pos.add(self.quat.rotate_vec(child.pos)),
    quat: self.quat.mul(child.quat).normalize(),
  }
}

///|
pub fn Transform::inverse(self : Transform) -> Transform {
  let q_inv = self.quat.conj().normalize()
  { pos: q_inv.rotate_vec(self.pos.neg()), quat: q_inv, }
}

///|
pub fn Transform::apply_point(self : Transform, p : Vec3) -> Vec3 {
  self.pos.add(self.quat.rotate_vec(p))
}

///|
pub fn Transform::apply_dir(self : Transform, d : Vec3) -> Vec3 {
  self.quat.rotate_vec(d)
}

// ============================================================================
// 3x3 Symmetric Jacobi Eigendecomposition (for fullinertia & composite inertia)
// ============================================================================

///|
#derive(Eq, Debug)
pub struct Eigen3 {
  values : Vec3
  vectors : Mat3
  quat : Quat
}

///|
/// Diagonalizes a 3x3 symmetric matrix `sym` into descending eigenvalues `values`
/// and a right-handed orthonormal basis `vectors` (`det = +1`) with equivalent unit `quat`.
pub fn jacobi_eigen_sym3(sym : Mat3) -> Eigen3 {
  // Working 3x3 symmetric entries stored as flat array
  let a : Array[Double] = [
    sym.m00,
    0.5 * (sym.m01 + sym.m10),
    0.5 * (sym.m02 + sym.m20),
    0.5 * (sym.m01 + sym.m10),
    sym.m11,
    0.5 * (sym.m12 + sym.m21),
    0.5 * (sym.m02 + sym.m20),
    0.5 * (sym.m12 + sym.m21),
    sym.m22,
  ]
  let v : Array[Double] = [1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0]
  for _iter = 0; _iter < 60; _iter = _iter + 1 {
    // Pick largest off-diagonal element among (0,1), (0,2), (1,2)
    let a01 = abs_d(a[1])
    let a02 = abs_d(a[2])
    let a12 = abs_d(a[5])
    let (p, q, off) = if a01 >= a02 && a01 >= a12 {
      (0, 1, a01)
    } else if a02 >= a12 {
      (0, 2, a02)
    } else {
      (1, 2, a12)
    }
    if off < 1.0e-15 {
      break
    }
    let app = a[p * 3 + p]
    let aqq = a[q * 3 + q]
    let apq = a[p * 3 + q]
    let tau = (aqq - app) / (2.0 * apq)
    let t = if tau >= 0.0 {
      1.0 / (tau + (1.0 + tau * tau).sqrt())
    } else {
      -1.0 / (-tau + (1.0 + tau * tau).sqrt())
    }
    let c = 1.0 / (1.0 + t * t).sqrt()
    let s = t * c
    // Update A = G^T A G
    a[p * 3 + p] = app - t * apq
    a[q * 3 + q] = aqq + t * apq
    a[p * 3 + q] = 0.0
    a[q * 3 + p] = 0.0
    let r = 3 - p - q
    let arp = a[r * 3 + p]
    let arq = a[r * 3 + q]
    a[r * 3 + p] = c * arp - s * arq
    a[p * 3 + r] = a[r * 3 + p]
    a[r * 3 + q] = s * arp + c * arq
    a[q * 3 + r] = a[r * 3 + q]
    // Update V = V G
    for row = 0; row < 3; row = row + 1 {
      let vrp = v[row * 3 + p]
      let vrq = v[row * 3 + q]
      v[row * 3 + p] = c * vrp - s * vrq
      v[row * 3 + q] = s * vrp + c * vrq
    }
  }
  // Extract eigenvalues and columns, then sort descending (matches MuJoCo inertia convention)
  let vals : Array[Double] = [a[0], a[4], a[8]]
  let cols : Array[Vec3] = [
    Vec3::new(v[0], v[3], v[6]).normalize(),
    Vec3::new(v[1], v[4], v[7]).normalize(),
    Vec3::new(v[2], v[5], v[8]).normalize(),
  ]
  let idx : Array[Int32] = [0, 1, 2]
  for i = 0; i < 3; i = i + 1 {
    for j = i + 1; j < 3; j = j + 1 {
      if vals[idx[j]] > vals[idx[i]] {
        let tmp = idx[i]
        idx[i] = idx[j]
        idx[j] = tmp
      }
    }
  }
  let d0 = vals[idx[0]]
  let d1 = vals[idx[1]]
  let d2 = vals[idx[2]]
  let c0 = cols[idx[0]]
  let c1 = cols[idx[1]]
  let mut c2 = cols[idx[2]]
  // Enforce right-handed basis (det = +1)
  if c0.cross(c1).dot(c2) < 0.0 {
    c2 = c2.neg()
  }
  let rot = Mat3::from_cols(c0, c1, c2)
  let quat = Quat::from_mat3(rot).canonical()
  { values: Vec3::new(d0, d1, d2), vectors: rot, quat, }
}

// ============================================================================
// Spatial Inertia & Parallel Axis Theorem (Steiner's Theorem)
// ============================================================================

///|
/// Rigid-body mass properties expressed in a reference frame (e.g. body frame):
/// `mass`, center of mass `com`, and 3x3 inertia tensor `inertia_com` about `com`
/// aligned with the reference frame's axes.
#derive(Eq, Debug)
pub(all) struct BodyMassProps {
  mass : Double
  com : Vec3
  inertia_com : Mat3
}

///|
pub fn BodyMassProps::zero() -> BodyMassProps {
  { mass: 0.0, com: Vec3::zero(), inertia_com: Mat3::zero(), }
}

///|
/// Shift inertia tensor from a component's COM to a new point `offset = com_part - com_total`:
/// I_shift = m * (||d||^2 * I_3 - d d^T)
pub fn parallel_axis_shift(mass : Double, d : Vec3) -> Mat3 {
  let d2 = d.norm_sq()
  Mat3::new(
    mass * (d2 - d.x * d.x),
    -mass * d.x * d.y,
    -mass * d.x * d.z,
    -mass * d.y * d.x,
    mass * (d2 - d.y * d.y),
    -mass * d.y * d.z,
    -mass * d.z * d.x,
    -mass * d.z * d.y,
    mass * (d2 - d.z * d.z),
  )
}

///|
/// Combines a list of components (each given with mass, COM in body frame, and 3x3 inertia
/// about its own COM rotated into body frame) via Steiner's Parallel Axis Theorem.
pub fn combine_mass_props(parts : Array[BodyMassProps]) -> BodyMassProps {
  let mut total_mass = 0.0
  let mut weighted_com = Vec3::zero()
  for p in parts {
    if p.mass > 0.0 {
      total_mass = total_mass + p.mass
      weighted_com = weighted_com.add(p.com.scale(p.mass))
    }
  }
  if total_mass <= 0.0 {
    return BodyMassProps::zero()
  }
  let com = weighted_com.scale(1.0 / total_mass)
  let mut total_i = Mat3::zero()
  for p in parts {
    if p.mass > 0.0 {
      let d = p.com.sub(com)
      total_i = total_i.add(p.inertia_com).add(parallel_axis_shift(p.mass, d))
    }
  }
  { mass: total_mass, com, inertia_com: total_i, }
}

///|
/// Convert a diagonal principal inertia in a local frame rotated by `q` into a 3x3 tensor
/// aligned with the parent frame: R * diag(I) * R^T.
pub fn rotate_inertia_diag(diag : Vec3, q : Quat) -> Mat3 {
  let r = q.to_mat3()
  r.mul(Mat3::diag(diag)).mul(r.transpose())
}

///|
/// Rotate a general 3x3 inertia tensor by `r`: R * I * R^T.
pub fn rotate_inertia_mat(inertia : Mat3, r : Mat3) -> Mat3 {
  r.mul(inertia).mul(r.transpose())
}

///|
/// Diagonalize combined mass properties into MuJoCo's `(mass, ipos, iquat, principal_inertia)`.
pub fn to_principal_inertia(
  props : BodyMassProps,
) -> (Double, Vec3, Quat, Vec3) {
  if props.mass <= 0.0 {
    return (0.0, Vec3::zero(), Quat::identity(), Vec3::zero())
  }
  let eig = jacobi_eigen_sym3(props.inertia_com)
  (props.mass, props.com, eig.quat, eig.values)
}
