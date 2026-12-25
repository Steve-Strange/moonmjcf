///|
#derive(Eq, Debug)
pub(all) enum AngleUnit {
  Degree
  Radian
}

///|
#derive(Eq, Debug)
pub(all) enum InertiaFromGeom {
  Auto
  Always
  Never
}

///|
#derive(Eq, Debug)
pub(all) struct CompilerConfig {
  angle : AngleUnit
  eulerseq : String
  autolimits : Bool
  inertiafromgeom : InertiaFromGeom
  inertiagrouprange_min : Int32
  inertiagrouprange_max : Int32
  boundmass : Double
  boundinertia : Double
  balanceinertia : Bool
  meshdir : String
  texturedir : String
}

///|
pub fn CompilerConfig::default() -> CompilerConfig {
  {
    angle: Degree,
    eulerseq: "xyz",
    autolimits: true,
    inertiafromgeom: Auto,
    inertiagrouprange_min: 0,
    inertiagrouprange_max: 5,
    boundmass: 0.0,
    boundinertia: 0.0,
    balanceinertia: false,
    meshdir: "",
    texturedir: "",
  }
}

///|
#derive(Eq, Debug)
pub(all) struct OptionConfig {
  timestep : Double
  gravity : @m3.Vec3
  integrator : String
}

///|
pub fn OptionConfig::default() -> OptionConfig {
  {
    timestep: 0.002,
    gravity: @m3.Vec3::new(0.0, 0.0, -9.81),
    integrator: "Euler",
  }
}

///|
#derive(Eq, Debug)
pub(all) enum JointType {
  Free
  Ball
  Slide
  Hinge
}

///|
pub fn JointType::nq(self : JointType) -> Int32 {
  match self {
    Free => 7
    Ball => 4
    Slide | Hinge => 1
  }
}

///|
pub fn JointType::nv(self : JointType) -> Int32 {
  match self {
    Free => 6
    Ball => 3
    Slide | Hinge => 1
  }
}

///|
#derive(Eq, Debug)
pub(all) struct BodyDef {
  id : Int32
  name : String
  parent_id : Int32
  pos : @m3.Vec3
  quat : @m3.Quat
  mass : Double
  ipos : @m3.Vec3
  iquat : @m3.Quat
  inertia : @m3.Vec3
  jnt_start : Int32
  jnt_num : Int32
  dof_start : Int32
  dof_num : Int32
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub(all) struct JointDef {
  id : Int32
  name : String
  body_id : Int32
  joint_type : JointType
  qpos_adr : Int32
  dof_adr : Int32
  pos : @m3.Vec3
  axis : @m3.Vec3
  limited : Bool
  range_min : Double
  range_max : Double
  ref_val : Double
  springref : Double
  damping : Double
  stiffness : Double
  armature : Double
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub(all) struct GeomDef {
  id : Int32
  name : String
  body_id : Int32
  kind : @inertia.PrimitiveKind
  pos : @m3.Vec3
  quat : @m3.Quat
  size : @m3.Vec3
  density : Double
  mass : Double?
  group : Int32
  contype : Int32
  conaffinity : Int32
  mesh_name : String
  material_name : String
  rgba : Array[Double]
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub(all) struct SiteDef {
  id : Int32
  name : String
  body_id : Int32
  kind : @inertia.PrimitiveKind
  pos : @m3.Vec3
  quat : @m3.Quat
  size : @m3.Vec3
  group : Int32
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub(all) struct ActuatorDef {
  id : Int32
  name : String
  kind : String
  target_type : String
  target_name : String
  gear : Array[Double]
  ctrl_limited : Bool
  ctrl_min : Double
  ctrl_max : Double
  force_limited : Bool
  force_min : Double
  force_max : Double
  extra_attrs : Map[String, String]
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub(all) struct TendonTerm {
  kind : String
  target_name : String
  coef : Double
  sidesite : String
}

///|
#derive(Eq, Debug)
pub(all) struct TendonDef {
  id : Int32
  name : String
  kind : String
  terms : Array[TendonTerm]
  limited : Bool
  range_min : Double
  range_max : Double
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub(all) struct SensorDef {
  id : Int32
  name : String
  kind : String
  target_attr : String
  target_name : String
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub(all) struct EqualityDef {
  id : Int32
  name : String
  kind : String
  attrs : Map[String, String]
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub(all) struct KeyframeDef {
  id : Int32
  name : String
  time : Double
  qpos : Array[Double]
  qvel : Array[Double]
  ctrl : Array[Double]
  span : @xml.SourceSpan
}

///|
#derive(Eq, Debug)
pub(all) struct MjModel {
  name : String
  compiler : CompilerConfig
  option : OptionConfig
  bodies : Array[BodyDef]
  joints : Array[JointDef]
  geoms : Array[GeomDef]
  sites : Array[SiteDef]
  actuators : Array[ActuatorDef]
  tendons : Array[TendonDef]
  sensors : Array[SensorDef]
  equalities : Array[EqualityDef]
  keyframes : Array[KeyframeDef]
  nq : Int32
  nv : Int32
  qpos0 : Array[Double]
  body_by_name : Map[String, Int32]
  joint_by_name : Map[String, Int32]
  geom_by_name : Map[String, Int32]
  site_by_name : Map[String, Int32]
}

///|
pub fn MjModel::body_id(self : MjModel, name : String) -> Int32? {
  self.body_by_name.get(name)
}

///|
pub fn MjModel::joint_id(self : MjModel, name : String) -> Int32? {
  self.joint_by_name.get(name)
}

///|
pub fn MjModel::geom_id(self : MjModel, name : String) -> Int32? {
  self.geom_by_name.get(name)
}

///|
pub fn MjModel::site_id(self : MjModel, name : String) -> Int32? {
  self.site_by_name.get(name)
}

///|
pub fn MjModel::total_mass(self : MjModel) -> Double {
  let mut sum = 0.0
  for i = 1; i < self.bodies.length(); i = i + 1 {
    sum = sum + self.bodies[i].mass
  }
  sum
}
