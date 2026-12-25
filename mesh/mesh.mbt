///|
#derive(Eq, Debug)
pub(all) struct Triangle {
  a : @m3.Vec3
  b : @m3.Vec3
  c : @m3.Vec3
}

///|
#derive(Eq, Debug)
pub(all) struct TriMesh {
  name : String
  triangles : Array[Triangle]
}

///|
#derive(Eq, Debug)
pub(all) struct MeshBounds {
  min : @m3.Vec3
  max : @m3.Vec3
}

///|
#derive(Eq, Debug)
pub(all) struct MeshMassSummary {
  signed_volume : Double
  volume : Double
  surface_area : Double
  mass : Double
  com : @m3.Vec3
  inertia_com : @m3.Mat3
  principal_quat : @m3.Quat
  principal_inertia : @m3.Vec3
}

///|
pub fn TriMesh::triangle_count(self : TriMesh) -> Int32 {
  self.triangles.length()
}

///|
pub fn TriMesh::bounds(self : TriMesh) -> MeshBounds {
  if self.triangles.length() == 0 {
    return { min: @m3.Vec3::zero(), max: @m3.Vec3::zero(), }
  }
  let first = self.triangles[0].a
  let mut min_x = first.x
  let mut min_y = first.y
  let mut min_z = first.z
  let mut max_x = first.x
  let mut max_y = first.y
  let mut max_z = first.z
  for tri in self.triangles {
    let pts = [tri.a, tri.b, tri.c]
    for p in pts {
      if p.x < min_x {
        min_x = p.x
      }
      if p.y < min_y {
        min_y = p.y
      }
      if p.z < min_z {
        min_z = p.z
      }
      if p.x > max_x {
        max_x = p.x
      }
      if p.y > max_y {
        max_y = p.y
      }
      if p.z > max_z {
        max_z = p.z
      }
    }
  }
  {
    min: @m3.Vec3::new(min_x, min_y, min_z),
    max: @m3.Vec3::new(max_x, max_y, max_z),
  }
}

///|
fn outer_sym(u : @m3.Vec3, v : @m3.Vec3) -> @m3.Mat3 {
  @m3.Mat3::new(
    u.x * v.x,
    u.x * v.y,
    u.x * v.z,
    u.y * v.x,
    u.y * v.y,
    u.y * v.z,
    u.z * v.x,
    u.z * v.y,
    u.z * v.z,
  )
}

///|
/// Exact signed-tetrahedron divergence-theorem volume, surface area, center of mass,
/// and 3x3 inertia tensor for any watertight triangle mesh (matches DeepMind MuJoCo
/// `<geom type="mesh">` solid inertia integration).
pub fn compute_mesh_inertia(
  mesh : TriMesh,
  scale~ : @m3.Vec3 = @m3.Vec3::new(1.0, 1.0, 1.0),
  density~ : Double = 1000.0,
  explicit_mass~ : Double? = None,
) -> MeshMassSummary {
  if mesh.triangles.length() == 0 {
    return {
      signed_volume: 0.0,
      volume: 0.0,
      surface_area: 0.0,
      mass: 0.0,
      com: @m3.Vec3::zero(),
      inertia_com: @m3.Mat3::zero(),
      principal_quat: @m3.Quat::identity(),
      principal_inertia: @m3.Vec3::zero(),
    }
  }
  // Shift relative to first vertex for numerical stability on meshes far from origin
  let r0 = @m3.Vec3::new(
    mesh.triangles[0].a.x * scale.x,
    mesh.triangles[0].a.y * scale.y,
    mesh.triangles[0].a.z * scale.z,
  )
  let mut vol_signed = 0.0
  let mut area_sum = 0.0
  let mut com_num = @m3.Vec3::zero()
  let mut cov_origin = @m3.Mat3::zero()
  for tri in mesh.triangles {
    let a = @m3.Vec3::new(
      tri.a.x * scale.x - r0.x,
      tri.a.y * scale.y - r0.y,
      tri.a.z * scale.z - r0.z,
    )
    let b = @m3.Vec3::new(
      tri.b.x * scale.x - r0.x,
      tri.b.y * scale.y - r0.y,
      tri.b.z * scale.z - r0.z,
    )
    let c = @m3.Vec3::new(
      tri.c.x * scale.x - r0.x,
      tri.c.y * scale.y - r0.y,
      tri.c.z * scale.z - r0.z,
    )
    let cross_bc = b.cross(c)
    let vt = a.dot(cross_bc) / 6.0
    vol_signed = vol_signed + vt
    let tri_area = 0.5 * b.sub(a).cross(c.sub(a)).norm()
    area_sum = area_sum + tri_area
    com_num = com_num.add(a.add(b).add(c).scale(0.25 * vt))
    // Canonical tetrahedron covariance: (vt/20) * (2(aaT+bbT+ccT) + abT+baT+acT+caT+bcT+cbT)
    let sum_sq = outer_sym(a, a)
      .add(outer_sym(b, b))
      .add(outer_sym(c, c))
      .scale(2.0)
    let cross_m = outer_sym(a, b)
      .add(outer_sym(b, a))
      .add(outer_sym(a, c))
      .add(outer_sym(c, a))
      .add(outer_sym(b, c))
      .add(outer_sym(c, b))
    cov_origin = cov_origin.add(sum_sq.add(cross_m).scale(vt / 20.0))
  }
  let vol = @m3.abs_d(vol_signed)
  if vol < 1.0e-18 {
    return {
      signed_volume: vol_signed,
      volume: 0.0,
      surface_area: area_sum,
      mass: 0.0,
      com: r0,
      inertia_com: @m3.Mat3::zero(),
      principal_quat: @m3.Quat::identity(),
      principal_inertia: @m3.Vec3::zero(),
    }
  }
  let sign = if vol_signed < 0.0 { -1.0 } else { 1.0 }
  let com_rel = com_num.scale(1.0 / vol_signed)
  let cov_pos = cov_origin.scale(sign)
  let cov_com = cov_pos.add(outer_sym(com_rel, com_rel).scale(-vol))
  let mass = match explicit_mass {
    Some(m) => m
    None => density * vol
  }
  let rho = mass / vol
  let tr = cov_com.trace()
  let inertia_com = @m3.Mat3::new(
    rho * (tr - cov_com.m00),
    -rho * cov_com.m01,
    -rho * cov_com.m02,
    -rho * cov_com.m10,
    rho * (tr - cov_com.m11),
    -rho * cov_com.m12,
    -rho * cov_com.m20,
    -rho * cov_com.m21,
    rho * (tr - cov_com.m22),
  )
  let eig = @m3.jacobi_eigen_sym3(inertia_com)
  {
    signed_volume: vol_signed,
    volume: vol,
    surface_area: area_sum,
    mass,
    com: com_rel.add(r0),
    inertia_com,
    principal_quat: eig.quat,
    principal_inertia: eig.values,
  }
}

///|
/// Parse a Wavefront `.obj` ASCII mesh (supporting `v`, `f` with `v/vt/vn` indices,
/// negative relative indices, and fan triangulation of quads/n-gons).
pub fn parse_obj(src : String, name~ : String = "obj_mesh") -> TriMesh raise {
  let verts : Array[@m3.Vec3] = []
  let tris : Array[Triangle] = []
  for line_view in src.split("\n") {
    let line = line_view.to_owned()
    let toks = @xml.split_ws(line)
    if toks.length() == 0 {
      continue
    }
    if toks[0] == "v" && toks.length() >= 4 {
      let x = @xml.parse_double_mjcf(toks[1])
      let y = @xml.parse_double_mjcf(toks[2])
      let z = @xml.parse_double_mjcf(toks[3])
      verts.push(@m3.Vec3::new(x, y, z))
    } else if toks[0] == "f" && toks.length() >= 4 {
      let idxs : Array[Int32] = []
      for i = 1; i < toks.length(); i = i + 1 {
        let tok = toks[i]
        // Take vertex index before first '/'
        let slash_parts : Array[String] = []
        for sv in tok.split("/") {
          slash_parts.push(sv.to_owned())
        }
        let raw_i = @string.parse_int(slash_parts[0])
        let resolved = if raw_i < 0 {
          verts.length() + raw_i
        } else {
          raw_i - 1
        }
        if resolved < 0 || resolved >= verts.length() {
          fail("OBJ face vertex index out of bounds: " + raw_i.to_string())
        }
        idxs.push(resolved)
      }
      // Fan triangulate polygon (0, k, k+1)
      for k = 1; k + 1 < idxs.length(); k = k + 1 {
        tris.push({
          a: verts[idxs[0]],
          b: verts[idxs[k]],
          c: verts[idxs[k + 1]],
        })
      }
    }
  }
  { name, triangles: tris, }
}

///|
/// Parse an ASCII `.stl` triangle mesh (`solid ... facet normal ... vertex ... endsolid`).
pub fn parse_stl_ascii(
  src : String,
  name~ : String = "stl_mesh",
) -> TriMesh raise {
  let tris : Array[Triangle] = []
  let cur : Array[@m3.Vec3] = []
  for line_view in src.split("\n") {
    let toks = @xml.split_ws(line_view.to_owned())
    if toks.length() >= 4 && toks[0] == "vertex" {
      let x = @xml.parse_double_mjcf(toks[1])
      let y = @xml.parse_double_mjcf(toks[2])
      let z = @xml.parse_double_mjcf(toks[3])
      cur.push(@m3.Vec3::new(x, y, z))
      if cur.length() == 3 {
        tris.push({ a: cur[0], b: cur[1], c: cur[2], })
        cur.clear()
      }
    }
  }
  { name, triangles: tris, }
}

///|
fn read_u32_le(b : Bytes, off : Int32) -> UInt32 {
  let b0 = b[off].to_uint()
  let b1 = b[off + 1].to_uint()
  let b2 = b[off + 2].to_uint()
  let b3 = b[off + 3].to_uint()
  b0 | (b1 << 8) | (b2 << 16) | (b3 << 24)
}

///|
/// Exact pure-MoonBit IEEE-754 little-endian float32 decoder -> Double.
fn read_f32_le(b : Bytes, off : Int32) -> Double {
  let bits = read_u32_le(b, off)
  Float::reinterpret_from_uint(bits).to_double()
}

///|
/// Parse a binary `.stl` byte buffer (80-byte header + uint32 triangle count + 50-byte facets).
pub fn parse_stl_binary(
  bytes : Bytes,
  name~ : String = "binary_stl",
) -> TriMesh raise {
  if bytes.length() < 84 {
    fail("binary STL too short (< 84 bytes)")
  }
  let count = read_u32_le(bytes, 80).reinterpret_as_int()
  let expected_len = 84 + count * 50
  if count < 0 || bytes.length() < expected_len {
    fail(
      "binary STL truncated: expected at least " +
      expected_len.to_string() +
      " bytes",
    )
  }
  let tris : Array[Triangle] = []
  for i = 0; i < count; i = i + 1 {
    let base = 84 + i * 50
    // Skip 12-byte normal; read 3 vertices (9 float32 values)
    let a = @m3.Vec3::new(
      read_f32_le(bytes, base + 12),
      read_f32_le(bytes, base + 16),
      read_f32_le(bytes, base + 20),
    )
    let b = @m3.Vec3::new(
      read_f32_le(bytes, base + 24),
      read_f32_le(bytes, base + 28),
      read_f32_le(bytes, base + 32),
    )
    let c = @m3.Vec3::new(
      read_f32_le(bytes, base + 36),
      read_f32_le(bytes, base + 40),
      read_f32_le(bytes, base + 44),
    )
    tris.push({ a, b, c, })
  }
  { name, triangles: tris, }
}
