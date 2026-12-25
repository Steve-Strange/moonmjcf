///|
/// Re-export key types for ergonomic single-import usage via `@moonmjcf`.
pub type Vec3 = @m3.Vec3

///|
pub type Mat3 = @m3.Mat3

///|
pub type Quat = @m3.Quat

///|
pub type Transform = @m3.Transform

///|
pub type RawMjcf = @ast.RawMjcf

///|
pub type MjModel = @model.MjModel

///|
pub type MjData = @kin.MjData

///|
pub type Jacobian = @kin.Jacobian

///|
pub type MassMatrix = @dyn.MassMatrix

///|
pub type ValidationReport = @validate.ValidationReport

///|
pub type Diagnostic = @validate.Diagnostic

///|
pub type PrimitiveKind = @inertia.PrimitiveKind

///|
/// Parse an MJCF XML string (with optional virtual `<include>` file map) into a span-preserving AST.
pub fn parse(
  xml : String,
  file~ : String = "<memory>",
  includes~ : Map[String, String] = Map([]),
) -> RawMjcf raise @ast.AstError {
  @ast.parse_raw(xml, file~, includes~)
}

///|
/// Parse and compile an MJCF XML string into an immutable `MjModel` matching MuJoCo 4.2.0 semantics.
pub fn compile(
  xml : String,
  file~ : String = "<memory>",
  includes~ : Map[String, String] = Map([]),
) -> MjModel raise @compiler.CompileError {
  @compiler.compile_xml(xml, file~, includes~)
}

///|
/// Run the full static schema, cross-reference, and physical-invariant linter on raw MJCF XML.
pub fn validate(
  xml : String,
  file~ : String = "<memory>",
  includes~ : Map[String, String] = Map([]),
) -> ValidationReport {
  @validate.lint_xml(xml, file~, includes~)
}

///|
/// Evaluate forward kinematics and subtree centers of mass at configuration `qpos`.
pub fn forward_kinematics(m : MjModel, qpos : Array[Double]) -> MjData raise {
  @kin.forward_kinematics(m, qpos)
}

///|
/// Evaluate forward kinematics at the compiled reference configuration `model.qpos0`.
pub fn forward_kinematics_default(m : MjModel) -> MjData raise {
  @kin.forward_kinematics_default(m)
}

///|
/// Compute world-frame 6 x nv geometric Jacobian (`mj_jacBody`) of a body's origin.
pub fn jac_body(m : MjModel, data : MjData, body_id : Int32) -> Jacobian raise {
  @kin.jac_body(m, data, body_id)
}

///|
/// Compute world-frame 6 x nv geometric Jacobian (`mj_jacBodyCom`) of a body's center of mass.
pub fn jac_body_com(
  m : MjModel,
  data : MjData,
  body_id : Int32,
) -> Jacobian raise {
  @kin.jac_body_com(m, data, body_id)
}

///|
/// Compute world-frame 6 x nv geometric Jacobian (`mj_jacSite`) of a site.
pub fn jac_site(m : MjModel, data : MjData, site_id : Int32) -> Jacobian raise {
  @kin.jac_site(m, data, site_id)
}

///|
/// Compute world-frame 6 x nv geometric Jacobian (`mj_jac`) of an arbitrary 3D world point attached to `body_id`.
pub fn jac_point(
  m : MjModel,
  data : MjData,
  body_id : Int32,
  point : Vec3,
) -> Jacobian raise {
  @kin.jac_point(m, data, body_id, point)
}

///|
/// Integrate configuration `qpos` along velocity `qvel * dt` on the configuration manifold (`mj_integratePos`).
pub fn integrate_pos(
  m : MjModel,
  qpos : Array[Double],
  qvel : Array[Double],
  dt : Double,
) -> Array[Double] raise {
  @kin.integrate_pos(m, qpos, qvel, dt)
}

///|
/// Compute the dense symmetric generalized inertia matrix `M(q)` (`mj_fullM`).
pub fn mass_matrix(m : MjModel, data : MjData) -> MassMatrix raise {
  @dyn.mass_matrix(m, data)
}

///|
/// Compute generalized bias forces `qfrc_bias = C(q, qvel)*qvel + g(q)` via 6D world-frame RNEA.
pub fn rnea_bias(
  m : MjModel,
  data : MjData,
  qvel : Array[Double],
) -> Array[Double] raise {
  @dyn.rnea_bias(m, data, qvel)
}

///|
/// Compute full inverse dynamics `tau = M(q)*qacc + C(q, qvel)*qvel + g(q)` via 6D world-frame RNEA.
pub fn rnea_inverse_dynamics(
  m : MjModel,
  data : MjData,
  qvel : Array[Double],
  qacc : Array[Double],
) -> Array[Double] raise {
  @dyn.rnea_inverse_dynamics(m, data, qvel, qacc)
}

///|
/// Compute pure gravity torque `g(q)`.
pub fn gravity_forces(m : MjModel, data : MjData) -> Array[Double] raise {
  @dyn.gravity_forces(m, data)
}

///|
/// Compute unconstrained rigid-body forward dynamics `qacc = M(q)^{-1} (qfrc_passive + qfrc_actuator - qfrc_bias)`.
pub fn forward_dynamics(
  m : MjModel,
  data : MjData,
  qvel : Array[Double],
  ctrl~ : Array[Double] = [],
  qfrc_applied~ : Array[Double] = [],
) -> Array[Double] raise {
  @dyn.forward_dynamics(m, data, qvel, ctrl~, qfrc_applied~)
}

///|
/// Advance unconstrained rigid-body dynamics by `dt` via 4th-order Runge-Kutta on the SE(3)/SO(3) manifold.
pub fn step_rk4(
  m : MjModel,
  qpos : Array[Double],
  qvel : Array[Double],
  dt : Double,
  ctrl~ : Array[Double] = [],
) -> (Array[Double], Array[Double]) raise {
  @dyn.step_rk4(m, qpos, qvel, dt, ctrl~)
}

///|
/// Advance unconstrained rigid-body dynamics by `dt` via semi-implicit symplectic Euler.
pub fn step_euler(
  m : MjModel,
  qpos : Array[Double],
  qvel : Array[Double],
  dt : Double,
  ctrl~ : Array[Double] = [],
) -> (Array[Double], Array[Double]) raise {
  @dyn.step_euler(m, qpos, qvel, dt, ctrl~)
}

///|
/// Total mechanical kinetic energy `0.5 * qvel^T * M(q) * qvel`.
pub fn kinetic_energy(
  m : MjModel,
  data : MjData,
  qvel : Array[Double],
) -> Double raise {
  @dyn.kinetic_energy(m, data, qvel)
}

///|
/// Total gravitational + passive spring potential energy.
pub fn potential_energy(m : MjModel, data : MjData) -> Double {
  @dyn.potential_energy(m, data)
}

///|
/// Parse a Wavefront `.obj` mesh into triangles.
pub fn parse_obj(
  src : String,
  name~ : String = "obj_mesh",
) -> @mesh.TriMesh raise {
  @mesh.parse_obj(src, name~)
}

///|
/// Parse an ASCII `.stl` mesh into triangles.
pub fn parse_stl_ascii(
  src : String,
  name~ : String = "stl_mesh",
) -> @mesh.TriMesh raise {
  @mesh.parse_stl_ascii(src, name~)
}

///|
/// Parse a binary `.stl` byte buffer into triangles.
pub fn parse_stl_binary(
  bytes : Bytes,
  name~ : String = "binary_stl",
) -> @mesh.TriMesh raise {
  @mesh.parse_stl_binary(bytes, name~)
}

///|
/// Compute exact divergence-theorem volume, surface area, COM, and 3x3 inertia tensor of a watertight triangle mesh.
pub fn compute_mesh_inertia(
  mesh : @mesh.TriMesh,
  scale~ : Vec3 = @m3.Vec3::new(1.0, 1.0, 1.0),
  density~ : Double = 1000.0,
  explicit_mass~ : Double? = None,
) -> @mesh.MeshMassSummary {
  @mesh.compute_mesh_inertia(mesh, scale~, density~, explicit_mass~)
}

///|
/// Emit deterministic canonical MJCF XML (normalized radians, unit quaternions, resolved defaults & inertials).
pub fn to_canonical_xml(m : MjModel) -> String {
  @ser.to_canonical_xml(m)
}

///|
/// Emit structured JSON summary of compiled model topology and optional evaluated kinematics.
pub fn to_summary_json(m : MjModel, data? : MjData) -> String {
  match data {
    Some(d) => @ser.to_summary_json(m, data=d)
    None => @ser.to_summary_json(m)
  }
}

///|
/// Format an XML syntax or validation span for human-readable reports.
pub fn format_span(span : @xml.SourceSpan) -> String {
  span.format()
}
