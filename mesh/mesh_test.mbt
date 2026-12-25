///|
test "OBJ asymmetric tetrahedron matches MuJoCo 4.2.0 mesh mass, COM, and principal inertia" {
  let obj =
    #|v 0 0 0
    #|v 1 0 0
    #|v 0.2 0.8 0
    #|v 0.3 0.2 0.9
    #|f 1 3 2
    #|f 1 2 4
    #|f 2 3 4
    #|f 3 1 4
  let mesh = @mesh.parse_obj(obj, name="tet")
  assert_eq(mesh.triangle_count(), 4)
  let s = @mesh.compute_mesh_inertia(mesh, density=1000.0)
  // Verified directly against DeepMind MuJoCo 4.2.0 (float32 mesh storage -> ~1e-5 agreement):
  // TET mass: 119.9999986, ipos: [0.375, 0.25, 0.225], inertia: [7.7681045, 5.9714695, 5.52042551]
  assert_true(@m3.approx_eq(s.mass, 120.0, tol=1.0e-10))
  assert_true(s.com.approx_eq(@m3.Vec3::new(0.375, 0.25, 0.225), tol=1.0e-12))
  assert_true(
    s.principal_inertia.approx_eq(
      @m3.Vec3::new(7.7681045, 5.9714695, 5.52042551),
      tol=1.0e-5,
    ),
  )
}

///|
test "ASCII STL and binary STL unit cube match exact analytical box inertia" {
  // Unit cube [0,1]^3 via ASCII STL (12 triangles)
  let stl =
    #|solid cube
    #|facet normal 0 0 -1
    #|  outer loop
    #|    vertex 0 0 0
    #|    vertex 0 1 0
    #|    vertex 1 1 0
    #|  endloop
    #|endfacet
    #|facet normal 0 0 -1
    #|  outer loop
    #|    vertex 0 0 0
    #|    vertex 1 1 0
    #|    vertex 1 0 0
    #|  endloop
    #|endfacet
    #|facet normal 0 0 1
    #|  outer loop
    #|    vertex 0 0 1
    #|    vertex 1 0 1
    #|    vertex 1 1 1
    #|  endloop
    #|endfacet
    #|facet normal 0 0 1
    #|  outer loop
    #|    vertex 0 0 1
    #|    vertex 1 1 1
    #|    vertex 0 1 1
    #|  endloop
    #|endfacet
    #|facet normal 0 -1 0
    #|  outer loop
    #|    vertex 0 0 0
    #|    vertex 1 0 0
    #|    vertex 1 0 1
    #|  endloop
    #|endfacet
    #|facet normal 0 -1 0
    #|  outer loop
    #|    vertex 0 0 0
    #|    vertex 1 0 1
    #|    vertex 0 0 1
    #|  endloop
    #|endfacet
    #|facet normal 0 1 0
    #|  outer loop
    #|    vertex 0 1 0
    #|    vertex 0 1 1
    #|    vertex 1 1 1
    #|  endloop
    #|endfacet
    #|facet normal 0 1 0
    #|  outer loop
    #|    vertex 0 1 0
    #|    vertex 1 1 1
    #|    vertex 1 1 0
    #|  endloop
    #|endfacet
    #|facet normal -1 0 0
    #|  outer loop
    #|    vertex 0 0 0
    #|    vertex 0 0 1
    #|    vertex 0 1 1
    #|  endloop
    #|endfacet
    #|facet normal -1 0 0
    #|  outer loop
    #|    vertex 0 0 0
    #|    vertex 0 1 1
    #|    vertex 0 1 0
    #|  endloop
    #|endfacet
    #|facet normal 1 0 0
    #|  outer loop
    #|    vertex 1 0 0
    #|    vertex 1 1 0
    #|    vertex 1 1 1
    #|  endloop
    #|endfacet
    #|facet normal 1 0 0
    #|  outer loop
    #|    vertex 1 0 0
    #|    vertex 1 1 1
    #|    vertex 1 0 1
    #|  endloop
    #|endfacet
    #|endsolid cube
  let m = @mesh.parse_stl_ascii(stl, name="cube")
  assert_eq(m.triangle_count(), 12)
  // Scale to box (0.4, 0.6, 0.8) => half-extents (0.2, 0.3, 0.4), density=1000
  // Exact MuJoCo box: mass=192, inertia=[16.0, 12.8, 8.32]
  let s = @mesh.compute_mesh_inertia(
    m,
    scale=@m3.Vec3::new(0.4, 0.6, 0.8),
    density=1000.0,
  )
  assert_true(@m3.approx_eq(s.mass, 192.0, tol=1.0e-10))
  assert_true(s.com.approx_eq(@m3.Vec3::new(0.2, 0.3, 0.4), tol=1.0e-12))
  assert_true(
    s.principal_inertia.approx_eq(@m3.Vec3::new(16.0, 12.8, 8.32), tol=1.0e-10),
  )
  // Build a binary STL buffer for the 4-triangle tetrahedron and verify binary decoder!
  let buf : Array[Byte] = Array::make(84 + 4 * 50, b'\x00')
  buf[80] = b'\x04'
  let write_f32 = (off : Int32, val : Double) => {
    let bits = Float::from_double(val).reinterpret_as_uint()
    buf[off + 0] = (bits & 0xFFU).to_byte()
    buf[off + 1] = ((bits >> 8) & 0xFFU).to_byte()
    buf[off + 2] = ((bits >> 16) & 0xFFU).to_byte()
    buf[off + 3] = ((bits >> 24) & 0xFFU).to_byte()
  }
  let v0 = (0.0, 0.0, 0.0)
  let v1 = (1.0, 0.0, 0.0)
  let v2 = (0.2, 0.8, 0.0)
  let v3 = (0.3, 0.2, 0.9)
  let faces = [(v0, v2, v1), (v0, v1, v3), (v1, v2, v3), (v2, v0, v3)]
  for fi = 0; fi < 4; fi = fi + 1 {
    let base = 84 + fi * 50
    let (pa, pb, pc) = faces[fi]
    write_f32(base + 12, pa.0)
    write_f32(base + 16, pa.1)
    write_f32(base + 20, pa.2)
    write_f32(base + 24, pb.0)
    write_f32(base + 28, pb.1)
    write_f32(base + 32, pb.2)
    write_f32(base + 36, pc.0)
    write_f32(base + 40, pc.1)
    write_f32(base + 44, pc.2)
  }
  let bin_mesh = @mesh.parse_stl_binary(Bytes::from_array(buf))
  assert_eq(bin_mesh.triangle_count(), 4)
  let sb = @mesh.compute_mesh_inertia(bin_mesh, density=1000.0)
  assert_true(@m3.approx_eq(sb.mass, 120.0, tol=1.0e-4))
}
