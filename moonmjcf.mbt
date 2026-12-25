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
