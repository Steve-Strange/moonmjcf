///|
#derive(Eq, Debug)
pub(all) struct MjData {
  qpos : Array[Double]
  xpos : Array[@m3.Vec3]
  xquat : Array[@m3.Quat]
  xmat : Array[@m3.Mat3]
  xipos : Array[@m3.Vec3]
  ximat : Array[@m3.Mat3]
  xanchor : Array[@m3.Vec3]
  xaxis : Array[@m3.Vec3]
  jnt_world_quat : Array[@m3.Quat]
  geom_xpos : Array[@m3.Vec3]
  geom_xmat : Array[@m3.Mat3]
  site_xpos : Array[@m3.Vec3]
  site_xmat : Array[@m3.Mat3]
  subtree_mass : Array[Double]
  subtree_com : Array[@m3.Vec3]
}

///|
#derive(Eq, Debug)
pub(all) struct Jacobian {
  nv : Int32
  /// Linear velocity Jacobian 3 x nv (row-major: row * nv + col)
  jacp : Array[Double]
  /// Angular velocity Jacobian 3 x nv (row-major: row * nv + col)
  jacr : Array[Double]
}

///|
pub fn Jacobian::get_p(self : Jacobian, row : Int32, col : Int32) -> Double {
  self.jacp[row * self.nv + col]
}

///|
pub fn Jacobian::get_r(self : Jacobian, row : Int32, col : Int32) -> Double {
  self.jacr[row * self.nv + col]
}

///|
/// Evaluate MuJoCo forward kinematics (`mj_kinematics` + `mj_comPos` subtree COM) for a given `qpos`.
/// Supports Free (7 qpos / 6 dof), Ball (4 qpos / 3 dof), Hinge (1/1), Slide (1/1),
/// multiple joints per body in XML order, displaced joint anchors, and non-zero `ref`.
pub fn forward_kinematics(
  m : @model.MjModel,
  qpos : Array[Double],
) -> MjData raise {
  if qpos.length() != m.nq {
    fail(
      "qpos length (" +
      qpos.length().to_string() +
      ") does not match model.nq (" +
      m.nq.to_string() +
      ")",
    )
  }
  let nb = m.bodies.length()
  let nj = m.joints.length()
  let ng = m.geoms.length()
  let ns = m.sites.length()
  let xpos : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  let xquat : Array[@m3.Quat] = Array::make(nb, @m3.Quat::identity())
  let xmat : Array[@m3.Mat3] = Array::make(nb, @m3.Mat3::identity())
  let xipos : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  let ximat : Array[@m3.Mat3] = Array::make(nb, @m3.Mat3::identity())
  let xanchor : Array[@m3.Vec3] = Array::make(nj, @m3.Vec3::zero())
  let xaxis : Array[@m3.Vec3] = Array::make(nj, @m3.Vec3::unit_z())
  let jnt_world_quat : Array[@m3.Quat] = Array::make(nj, @m3.Quat::identity())
  for b = 1; b < nb; b = b + 1 {
    let body = m.bodies[b]
    let p = body.parent_id
    let j0 = body.jnt_start
    let jn = body.jnt_num
    if jn == 1 && m.joints[j0].joint_type == @model.Free {
      let qa = m.joints[j0].qpos_adr
      let pos = @m3.Vec3::new(qpos[qa], qpos[qa + 1], qpos[qa + 2])
      let quat = @m3.Quat::new(
        qpos[qa + 3],
        qpos[qa + 4],
        qpos[qa + 5],
        qpos[qa + 6],
      ).normalize()
      xpos[b] = pos
      xquat[b] = quat
      xanchor[j0] = pos
      xaxis[j0] = quat.rotate_vec(@m3.Vec3::unit_z())
      jnt_world_quat[j0] = quat
    } else {
      let mut pos = xpos[p].add(xquat[p].rotate_vec(body.pos))
      let mut quat = xquat[p].mul(body.quat).normalize()
      for j = j0; j < j0 + jn; j = j + 1 {
        let jnt = m.joints[j]
        let qa = jnt.qpos_adr
        let anchor = pos.add(quat.rotate_vec(jnt.pos))
        let axis = quat.rotate_vec(jnt.axis).normalize()
        xanchor[j] = anchor
        xaxis[j] = axis
        match jnt.joint_type {
          @model.Slide => {
            let dq = qpos[qa] - jnt.ref_val
            pos = pos.add(axis.scale(dq))
            jnt_world_quat[j] = quat
          }
          @model.Hinge => {
            let dq = qpos[qa] - jnt.ref_val
            let q_loc = @m3.Quat::from_axis_angle(jnt.axis, dq)
            quat = quat.mul(q_loc).normalize()
            pos = anchor.sub(quat.rotate_vec(jnt.pos))
            jnt_world_quat[j] = quat
          }
          @model.Ball => {
            let qb = @m3.Quat::new(
              qpos[qa],
              qpos[qa + 1],
              qpos[qa + 2],
              qpos[qa + 3],
            ).normalize()
            quat = quat.mul(qb).normalize()
            pos = anchor.sub(quat.rotate_vec(jnt.pos))
            jnt_world_quat[j] = quat
          }
          @model.Free => ()
        }
      }
      xpos[b] = pos
      xquat[b] = quat
    }
    xmat[b] = xquat[b].to_mat3()
    xipos[b] = xpos[b].add(xquat[b].rotate_vec(body.ipos))
    ximat[b] = xmat[b].mul(body.iquat.to_mat3())
  }
  let geom_xpos : Array[@m3.Vec3] = Array::make(ng, @m3.Vec3::zero())
  let geom_xmat : Array[@m3.Mat3] = Array::make(ng, @m3.Mat3::identity())
  for g = 0; g < ng; g = g + 1 {
    let gd = m.geoms[g]
    let b = gd.body_id
    geom_xpos[g] = xpos[b].add(xquat[b].rotate_vec(gd.pos))
    geom_xmat[g] = xmat[b].mul(gd.quat.to_mat3())
  }
  let site_xpos : Array[@m3.Vec3] = Array::make(ns, @m3.Vec3::zero())
  let site_xmat : Array[@m3.Mat3] = Array::make(ns, @m3.Mat3::identity())
  for s = 0; s < ns; s = s + 1 {
    let sd = m.sites[s]
    let b = sd.body_id
    site_xpos[s] = xpos[b].add(xquat[b].rotate_vec(sd.pos))
    site_xmat[s] = xmat[b].mul(sd.quat.to_mat3())
  }
  // Subtree mass and center of mass (bottom-up pass)
  let subtree_mass : Array[Double] = Array::make(nb, 0.0)
  let subtree_weighted : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  for b = 0; b < nb; b = b + 1 {
    let bm = m.bodies[b].mass
    subtree_mass[b] = bm
    subtree_weighted[b] = xipos[b].scale(bm)
  }
  for b = nb - 1; b >= 1; b = b - 1 {
    let p = m.bodies[b].parent_id
    subtree_mass[p] = subtree_mass[p] + subtree_mass[b]
    subtree_weighted[p] = subtree_weighted[p].add(subtree_weighted[b])
  }
  let subtree_com : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  for b = 0; b < nb; b = b + 1 {
    if subtree_mass[b] > 1.0e-15 {
      subtree_com[b] = subtree_weighted[b].scale(1.0 / subtree_mass[b])
    } else {
      subtree_com[b] = xpos[b]
    }
  }
  {
    qpos: qpos.copy(),
    xpos,
    xquat,
    xmat,
    xipos,
    ximat,
    xanchor,
    xaxis,
    jnt_world_quat,
    geom_xpos,
    geom_xmat,
    site_xpos,
    site_xmat,
    subtree_mass,
    subtree_com,
  }
}

///|
/// Convenience helper: evaluate forward kinematics at `model.qpos0`.
pub fn forward_kinematics_default(m : @model.MjModel) -> MjData raise {
  forward_kinematics(m, m.qpos0)
}

///|
fn set_jac_col(
  jacp : Array[Double],
  jacr : Array[Double],
  nv : Int32,
  col : Int32,
  lin : @m3.Vec3,
  ang : @m3.Vec3,
) -> Unit {
  jacp[0 * nv + col] = lin.x
  jacp[1 * nv + col] = lin.y
  jacp[2 * nv + col] = lin.z
  jacr[0 * nv + col] = ang.x
  jacr[1 * nv + col] = ang.y
  jacr[2 * nv + col] = ang.z
}

///|
/// Compute MuJoCo world-frame 6 x nv geometric Jacobian (`mj_jac`) for an arbitrary 3D world `point`
/// rigidly attached to `body_id`. Matches `mujoco.mj_jac(model, data, jacp, jacr, point, body_id)`.
pub fn jac_point(
  m : @model.MjModel,
  data : MjData,
  body_id : Int32,
  point : @m3.Vec3,
) -> Jacobian raise {
  if body_id < 0 || body_id >= m.bodies.length() {
    fail("body_id out of range")
  }
  let nv = m.nv
  let jacp : Array[Double] = Array::make(3 * nv, 0.0)
  let jacr : Array[Double] = Array::make(3 * nv, 0.0)
  let mut cur = body_id
  while cur > 0 {
    let body = m.bodies[cur]
    for j = body.jnt_start; j < body.jnt_start + body.jnt_num; j = j + 1 {
      let jnt = m.joints[j]
      let d = jnt.dof_adr
      let anchor = data.xanchor[j]
      let offset = point.sub(anchor)
      match jnt.joint_type {
        @model.Slide => {
          let ax = data.xaxis[j]
          set_jac_col(jacp, jacr, nv, d, ax, @m3.Vec3::zero())
        }
        @model.Hinge => {
          let ax = data.xaxis[j]
          set_jac_col(jacp, jacr, nv, d, ax.cross(offset), ax)
        }
        @model.Ball => {
          // Ball angular DOFs use current joint child-frame axes expressed in world coordinates
          let rot = data.jnt_world_quat[j].to_mat3()
          let ex = @m3.Vec3::new(rot.m00, rot.m10, rot.m20)
          let ey = @m3.Vec3::new(rot.m01, rot.m11, rot.m21)
          let ez = @m3.Vec3::new(rot.m02, rot.m12, rot.m22)
          set_jac_col(jacp, jacr, nv, d + 0, ex.cross(offset), ex)
          set_jac_col(jacp, jacr, nv, d + 1, ey.cross(offset), ey)
          set_jac_col(jacp, jacr, nv, d + 2, ez.cross(offset), ez)
        }
        @model.Free => {
          // Translational DOFs: world basis vectors
          set_jac_col(
            jacp,
            jacr,
            nv,
            d + 0,
            @m3.Vec3::unit_x(),
            @m3.Vec3::zero(),
          )
          set_jac_col(
            jacp,
            jacr,
            nv,
            d + 1,
            @m3.Vec3::unit_y(),
            @m3.Vec3::zero(),
          )
          set_jac_col(
            jacp,
            jacr,
            nv,
            d + 2,
            @m3.Vec3::unit_z(),
            @m3.Vec3::zero(),
          )
          // Rotational DOFs: current body-frame basis expressed in world coordinates
          let rot = data.xmat[cur]
          let ex = @m3.Vec3::new(rot.m00, rot.m10, rot.m20)
          let ey = @m3.Vec3::new(rot.m01, rot.m11, rot.m21)
          let ez = @m3.Vec3::new(rot.m02, rot.m12, rot.m22)
          set_jac_col(jacp, jacr, nv, d + 3, ex.cross(offset), ex)
          set_jac_col(jacp, jacr, nv, d + 4, ey.cross(offset), ey)
          set_jac_col(jacp, jacr, nv, d + 5, ez.cross(offset), ez)
        }
      }
    }
    cur = body.parent_id
  }
  { nv, jacp, jacr, }
}

///|
/// Matches `mujoco.mj_jacBody`: Jacobian of body origin `xpos[body_id]`.
pub fn jac_body(
  m : @model.MjModel,
  data : MjData,
  body_id : Int32,
) -> Jacobian raise {
  jac_point(m, data, body_id, data.xpos[body_id])
}

///|
/// Matches `mujoco.mj_jacBodyCom`: Jacobian of body center of mass `xipos[body_id]`.
pub fn jac_body_com(
  m : @model.MjModel,
  data : MjData,
  body_id : Int32,
) -> Jacobian raise {
  jac_point(m, data, body_id, data.xipos[body_id])
}

///|
/// Matches `mujoco.mj_jacSite`: Jacobian of site origin `site_xpos[site_id]`.
pub fn jac_site(
  m : @model.MjModel,
  data : MjData,
  site_id : Int32,
) -> Jacobian raise {
  if site_id < 0 || site_id >= m.sites.length() {
    fail("site_id out of range")
  }
  let s = m.sites[site_id]
  jac_point(m, data, s.body_id, data.site_xpos[site_id])
}

///|
/// Integrate `qpos` by velocity `qvel * dt` on the configuration manifold (matching `mj_integratePos`),
/// properly integrating `Free` and `Ball` quaternion tangent vectors via exponential map.
pub fn integrate_pos(
  m : @model.MjModel,
  qpos : Array[Double],
  qvel : Array[Double],
  dt : Double,
) -> Array[Double] raise {
  if qpos.length() != m.nq || qvel.length() != m.nv {
    fail("dimension mismatch in integrate_pos")
  }
  let out = qpos.copy()
  for j in m.joints {
    let qa = j.qpos_adr
    let da = j.dof_adr
    match j.joint_type {
      @model.Slide | @model.Hinge => out[qa] = qpos[qa] + qvel[da] * dt
      @model.Ball => {
        let q = @m3.Quat::new(
          qpos[qa],
          qpos[qa + 1],
          qpos[qa + 2],
          qpos[qa + 3],
        )
        let w = @m3.Vec3::new(qvel[da], qvel[da + 1], qvel[da + 2]).scale(dt)
        let wn = w.norm()
        let dq = if wn < 1.0e-15 {
          @m3.Quat::identity()
        } else {
          @m3.Quat::from_axis_angle(w.scale(1.0 / wn), wn)
        }
        let q2 = q.mul(dq).normalize()
        out[qa] = q2.w
        out[qa + 1] = q2.x
        out[qa + 2] = q2.y
        out[qa + 3] = q2.z
      }
      @model.Free => {
        out[qa + 0] = qpos[qa + 0] + qvel[da + 0] * dt
        out[qa + 1] = qpos[qa + 1] + qvel[da + 1] * dt
        out[qa + 2] = qpos[qa + 2] + qvel[da + 2] * dt
        let q = @m3.Quat::new(
          qpos[qa + 3],
          qpos[qa + 4],
          qpos[qa + 5],
          qpos[qa + 6],
        )
        let w = @m3.Vec3::new(qvel[da + 3], qvel[da + 4], qvel[da + 5]).scale(
          dt,
        )
        let wn = w.norm()
        let dq = if wn < 1.0e-15 {
          @m3.Quat::identity()
        } else {
          @m3.Quat::from_axis_angle(w.scale(1.0 / wn), wn)
        }
        let q2 = q.mul(dq).normalize()
        out[qa + 3] = q2.w
        out[qa + 4] = q2.x
        out[qa + 5] = q2.y
        out[qa + 6] = q2.z
      }
    }
  }
  out
}
