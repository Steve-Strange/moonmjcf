///|
fn fmt_num(x : Double) -> String {
  let clean = if @m3.abs_d(x) < 1.0e-15 { 0.0 } else { x }
  clean.to_string()
}

///|
fn fmt_vec3(v : @m3.Vec3) -> String {
  fmt_num(v.x) + " " + fmt_num(v.y) + " " + fmt_num(v.z)
}

///|
fn fmt_quat(q : @m3.Quat) -> String {
  let c = q.canonical()
  fmt_num(c.w) + " " + fmt_num(c.x) + " " + fmt_num(c.y) + " " + fmt_num(c.z)
}

///|
fn fmt_doubles(arr : Array[Double]) -> String {
  let buf = StringBuilder()
  for i = 0; i < arr.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(' ')
    }
    buf.write_string(fmt_num(arr[i]))
  }
  buf.to_string()
}

///|
fn attr(name : String, value : String) -> @xml.XmlAttr {
  { name, value, span: @xml.SourceSpan::unknown(), }
}

///|
fn build_geom_xml(g : @model.GeomDef) -> @xml.XmlElement {
  let attrs : Array[@xml.XmlAttr] = []
  if g.name != "" {
    attrs.push(attr("name", g.name))
  }
  attrs.push(attr("type", g.kind.as_str()))
  attrs.push(attr("pos", fmt_vec3(g.pos)))
  attrs.push(attr("quat", fmt_quat(g.quat)))
  match g.kind {
    @inertia.Sphere => attrs.push(attr("size", fmt_num(g.size.x)))
    @inertia.Capsule | @inertia.Cylinder =>
      attrs.push(attr("size", fmt_num(g.size.x) + " " + fmt_num(g.size.y)))
    @inertia.Box | @inertia.Ellipsoid | @inertia.Plane =>
      attrs.push(attr("size", fmt_vec3(g.size)))
    @inertia.Mesh | @inertia.Hfield =>
      if g.mesh_name != "" {
        attrs.push(attr("mesh", g.mesh_name))
      }
  }
  if g.group != 0 {
    attrs.push(attr("group", g.group.to_string()))
  }
  attrs.push(attr("contype", g.contype.to_string()))
  attrs.push(attr("conaffinity", g.conaffinity.to_string()))
  match g.mass {
    Some(ms) => attrs.push(attr("mass", fmt_num(ms)))
    None =>
      if g.density != 1000.0 {
        attrs.push(attr("density", fmt_num(g.density)))
      }
  }
  if g.rgba.length() == 4 {
    attrs.push(attr("rgba", fmt_doubles(g.rgba)))
  }
  @xml.XmlElement::new("geom", attrs, [])
}

///|
fn build_site_xml(s : @model.SiteDef) -> @xml.XmlElement {
  let attrs : Array[@xml.XmlAttr] = []
  if s.name != "" {
    attrs.push(attr("name", s.name))
  }
  attrs.push(attr("type", s.kind.as_str()))
  attrs.push(attr("pos", fmt_vec3(s.pos)))
  attrs.push(attr("quat", fmt_quat(s.quat)))
  match s.kind {
    @inertia.Sphere => attrs.push(attr("size", fmt_num(s.size.x)))
    @inertia.Capsule | @inertia.Cylinder =>
      attrs.push(attr("size", fmt_num(s.size.x) + " " + fmt_num(s.size.y)))
    _ => attrs.push(attr("size", fmt_vec3(s.size)))
  }
  if s.group != 0 {
    attrs.push(attr("group", s.group.to_string()))
  }
  @xml.XmlElement::new("site", attrs, [])
}

///|
fn build_joint_xml(j : @model.JointDef) -> @xml.XmlElement {
  if j.joint_type == @model.Free {
    let attrs : Array[@xml.XmlAttr] = []
    if j.name != "" {
      attrs.push(attr("name", j.name))
    }
    return @xml.XmlElement::new("freejoint", attrs, [])
  }
  let attrs : Array[@xml.XmlAttr] = []
  if j.name != "" {
    attrs.push(attr("name", j.name))
  }
  let jtype_str = match j.joint_type {
    @model.Hinge => "hinge"
    @model.Slide => "slide"
    @model.Ball => "ball"
    @model.Free => "free"
  }
  attrs.push(attr("type", jtype_str))
  attrs.push(attr("pos", fmt_vec3(j.pos)))
  if j.joint_type != @model.Ball {
    attrs.push(attr("axis", fmt_vec3(j.axis)))
  }
  if j.limited {
    attrs.push(attr("limited", "true"))
    attrs.push(attr("range", fmt_num(j.range_min) + " " + fmt_num(j.range_max)))
  } else {
    attrs.push(attr("limited", "false"))
  }
  if j.ref_val != 0.0 {
    attrs.push(attr("ref", fmt_num(j.ref_val)))
  }
  if j.springref != j.ref_val {
    attrs.push(attr("springref", fmt_num(j.springref)))
  }
  if j.damping != 0.0 {
    attrs.push(attr("damping", fmt_num(j.damping)))
  }
  if j.stiffness != 0.0 {
    attrs.push(attr("stiffness", fmt_num(j.stiffness)))
  }
  if j.armature != 0.0 {
    attrs.push(attr("armature", fmt_num(j.armature)))
  }
  @xml.XmlElement::new("joint", attrs, [])
}

///|
fn build_body_xml(m : @model.MjModel, body_id : Int32) -> @xml.XmlElement {
  let b = m.bodies[body_id]
  let attrs : Array[@xml.XmlAttr] = []
  if b.name != "" {
    attrs.push(attr("name", b.name))
  }
  attrs.push(attr("pos", fmt_vec3(b.pos)))
  attrs.push(attr("quat", fmt_quat(b.quat)))
  let children : Array[@xml.XmlElement] = []
  if b.mass > 0.0 {
    children.push(
      @xml.XmlElement::new(
        "inertial",
        [
          attr("pos", fmt_vec3(b.ipos)),
          attr("quat", fmt_quat(b.iquat)),
          attr("mass", fmt_num(b.mass)),
          attr("diaginertia", fmt_vec3(b.inertia)),
        ],
        [],
      ),
    )
  }
  for j = b.jnt_start; j < b.jnt_start + b.jnt_num; j = j + 1 {
    children.push(build_joint_xml(m.joints[j]))
  }
  for g in m.geoms {
    if g.body_id == body_id &&
      g.kind != @inertia.Mesh &&
      g.kind != @inertia.Hfield {
      children.push(build_geom_xml(g))
    }
  }
  for s in m.sites {
    if s.body_id == body_id {
      children.push(build_site_xml(s))
    }
  }
  for cid = 1; cid < m.bodies.length(); cid = cid + 1 {
    if m.bodies[cid].parent_id == body_id {
      children.push(build_body_xml(m, cid))
    }
  }
  @xml.XmlElement::new("body", attrs, children)
}

///|
/// Emit a deterministic, self-contained canonical MJCF XML representation of a compiled `MjModel`.
/// All angles are normalized to radians, all orientations to unit `quat`, all `<default>` / `<frame>`
/// cascades are fully resolved, and explicit `<inertial>` elements preserve exact compiled inertia.
/// Output loads directly into DeepMind `mujoco.MjModel.from_xml_string()` with semantic parity.
pub fn to_canonical_xml(m : @model.MjModel) -> String {
  let root_children : Array[@xml.XmlElement] = []
  root_children.push(
    @xml.XmlElement::new(
      "compiler",
      [
        attr("angle", "radian"),
        attr("coordinate", "local"),
        attr("autolimits", "true"),
        attr("inertiafromgeom", "auto"),
      ],
      [],
    ),
  )
  root_children.push(
    @xml.XmlElement::new(
      "option",
      [
        attr("timestep", fmt_num(m.option.timestep)),
        attr("gravity", fmt_vec3(m.option.gravity)),
        attr("integrator", m.option.integrator),
      ],
      [],
    ),
  )
  let wb_children : Array[@xml.XmlElement] = []
  for g in m.geoms {
    if g.body_id == 0 && g.kind != @inertia.Mesh && g.kind != @inertia.Hfield {
      wb_children.push(build_geom_xml(g))
    }
  }
  for s in m.sites {
    if s.body_id == 0 {
      wb_children.push(build_site_xml(s))
    }
  }
  for bid = 1; bid < m.bodies.length(); bid = bid + 1 {
    if m.bodies[bid].parent_id == 0 {
      wb_children.push(build_body_xml(m, bid))
    }
  }
  root_children.push(@xml.XmlElement::new("worldbody", [], wb_children))
  if m.tendons.length() > 0 {
    let t_elems : Array[@xml.XmlElement] = []
    for t in m.tendons {
      let t_attrs : Array[@xml.XmlAttr] = []
      if t.name != "" {
        t_attrs.push(attr("name", t.name))
      }
      if t.limited {
        t_attrs.push(attr("limited", "true"))
        t_attrs.push(
          attr("range", fmt_num(t.range_min) + " " + fmt_num(t.range_max)),
        )
      }
      let term_elems : Array[@xml.XmlElement] = []
      for tm in t.terms {
        if tm.kind == "joint" {
          term_elems.push(
            @xml.XmlElement::new(
              "joint",
              [attr("joint", tm.target_name), attr("coef", fmt_num(tm.coef))],
              [],
            ),
          )
        } else if tm.kind == "site" {
          term_elems.push(
            @xml.XmlElement::new("site", [attr("site", tm.target_name)], []),
          )
        } else if tm.kind == "geom" {
          let g_attrs : Array[@xml.XmlAttr] = [attr("geom", tm.target_name)]
          if tm.sidesite != "" {
            g_attrs.push(attr("sidesite", tm.sidesite))
          }
          term_elems.push(@xml.XmlElement::new("geom", g_attrs, []))
        }
      }
      t_elems.push(@xml.XmlElement::new(t.kind, t_attrs, term_elems))
    }
    root_children.push(@xml.XmlElement::new("tendon", [], t_elems))
  }
  if m.actuators.length() > 0 {
    let a_elems : Array[@xml.XmlElement] = []
    for a in m.actuators {
      let a_attrs : Array[@xml.XmlAttr] = []
      if a.name != "" {
        a_attrs.push(attr("name", a.name))
      }
      if a.target_type != "" && a.target_name != "" {
        a_attrs.push(attr(a.target_type, a.target_name))
      }
      if a.gear.length() > 0 {
        a_attrs.push(attr("gear", fmt_doubles(a.gear)))
      }
      if a.ctrl_limited {
        a_attrs.push(attr("ctrllimited", "true"))
        a_attrs.push(
          attr("ctrlrange", fmt_num(a.ctrl_min) + " " + fmt_num(a.ctrl_max)),
        )
      }
      if a.force_limited {
        a_attrs.push(attr("forcelimited", "true"))
        a_attrs.push(
          attr("forcerange", fmt_num(a.force_min) + " " + fmt_num(a.force_max)),
        )
      }
      // Emit preserved transmission/control attributes (e.g. cranksite, slidersite, cranklength, kp, kv) in deterministic order
      let extra_keys = [
        "cranksite", "slidersite", "cranklength", "jointinparent", "kp", "kv", "dyntype",
        "gaintype", "biastype", "dynprm", "gainprm", "biasprm", "lengthrange", "force",
        "scale", "range", "timeconst",
      ]
      for ek in extra_keys {
        match a.extra_attrs.get(ek) {
          Some(ev) => a_attrs.push(attr(ek, ev))
          None => ()
        }
      }
      a_elems.push(@xml.XmlElement::new(a.kind, a_attrs, []))
    }
    root_children.push(@xml.XmlElement::new("actuator", [], a_elems))
  }
  if m.keyframes.length() > 0 {
    let k_elems : Array[@xml.XmlElement] = []
    for k in m.keyframes {
      let k_attrs : Array[@xml.XmlAttr] = []
      if k.name != "" {
        k_attrs.push(attr("name", k.name))
      }
      if k.time != 0.0 {
        k_attrs.push(attr("time", fmt_num(k.time)))
      }
      if k.qpos.length() > 0 {
        k_attrs.push(attr("qpos", fmt_doubles(k.qpos)))
      }
      if k.qvel.length() > 0 {
        k_attrs.push(attr("qvel", fmt_doubles(k.qvel)))
      }
      if k.ctrl.length() > 0 {
        k_attrs.push(attr("ctrl", fmt_doubles(k.ctrl)))
      }
      k_elems.push(@xml.XmlElement::new("key", k_attrs, []))
    }
    root_children.push(@xml.XmlElement::new("keyframe", [], k_elems))
  }
  let root = @xml.XmlElement::new(
    "mujoco",
    [attr("model", m.name)],
    root_children,
  )
  @xml.serialize_document(root)
}

///|
fn json_escape(s : String) -> String {
  let buf = StringBuilder()
  buf.write_char('"')
  for c in s.to_array() {
    match c {
      '"' => buf.write_string("\\\"")
      '\\' => buf.write_string("\\\\")
      '\n' => buf.write_string("\\n")
      '\r' => buf.write_string("\\r")
      '\t' => buf.write_string("\\t")
      _ => buf.write_char(c)
    }
  }
  buf.write_char('"')
  buf.to_string()
}

///|
fn json_vec3(v : @m3.Vec3) -> String {
  "[" + fmt_num(v.x) + "," + fmt_num(v.y) + "," + fmt_num(v.z) + "]"
}

///|
fn json_quat(q : @m3.Quat) -> String {
  "[" +
  fmt_num(q.w) +
  "," +
  fmt_num(q.x) +
  "," +
  fmt_num(q.y) +
  "," +
  fmt_num(q.z) +
  "]"
}

///|
fn json_doubles(arr : Array[Double]) -> String {
  let buf = StringBuilder()
  buf.write_char('[')
  for i = 0; i < arr.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    buf.write_string(fmt_num(arr[i]))
  }
  buf.write_char(']')
  buf.to_string()
}

///|
/// Serialize compiled model topology and optional evaluated kinematics (`MjData`) as clean JSON
/// for downstream web/WASM visualizers and automated differential harnesses.
pub fn to_summary_json(m : @model.MjModel, data? : @kin.MjData) -> String {
  let buf = StringBuilder()
  buf.write_string("{\"model\":")
  buf.write_string(json_escape(m.name))
  buf.write_string(",\"nbody\":")
  buf.write_string(m.bodies.length().to_string())
  buf.write_string(",\"njnt\":")
  buf.write_string(m.joints.length().to_string())
  buf.write_string(",\"nq\":")
  buf.write_string(m.nq.to_string())
  buf.write_string(",\"nv\":")
  buf.write_string(m.nv.to_string())
  buf.write_string(",\"ngeom\":")
  buf.write_string(m.geoms.length().to_string())
  buf.write_string(",\"nsite\":")
  buf.write_string(m.sites.length().to_string())
  buf.write_string(",\"total_mass\":")
  buf.write_string(fmt_num(m.total_mass()))
  buf.write_string(",\"qpos0\":")
  buf.write_string(json_doubles(m.qpos0))
  buf.write_string(",\"bodies\":[")
  for i = 0; i < m.bodies.length(); i = i + 1 {
    if i > 0 {
      buf.write_char(',')
    }
    let b = m.bodies[i]
    buf.write_string("{\"id\":")
    buf.write_string(b.id.to_string())
    buf.write_string(",\"name\":")
    buf.write_string(json_escape(b.name))
    buf.write_string(",\"parent_id\":")
    buf.write_string(b.parent_id.to_string())
    buf.write_string(",\"mass\":")
    buf.write_string(fmt_num(b.mass))
    buf.write_string(",\"ipos\":")
    buf.write_string(json_vec3(b.ipos))
    buf.write_string(",\"inertia\":")
    buf.write_string(json_vec3(b.inertia))
    match data {
      Some(d) => {
        buf.write_string(",\"xpos\":")
        buf.write_string(json_vec3(d.xpos[i]))
        buf.write_string(",\"xquat\":")
        buf.write_string(json_quat(d.xquat[i]))
        buf.write_string(",\"xipos\":")
        buf.write_string(json_vec3(d.xipos[i]))
        buf.write_string(",\"subtree_com\":")
        buf.write_string(json_vec3(d.subtree_com[i]))
      }
      None => ()
    }
    buf.write_char('}')
  }
  buf.write_string("]}")
  buf.to_string()
}
