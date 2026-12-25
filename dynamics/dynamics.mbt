///|
#derive(Eq, Debug)
pub(all) struct MassMatrix {
  nv : Int32
  /// Dense symmetric nv x nv mass matrix stored in row-major order (`row * nv + col`).
  data : Array[Double]
}

///|
pub fn MassMatrix::get(self : MassMatrix, row : Int32, col : Int32) -> Double {
  self.data[row * self.nv + col]
}

///|
/// Compute the dense symmetric generalized inertia (mass) matrix `M(q)` matching
/// `mujoco.mj_fullM(model, M, data.qM)`, including joint `armature` on the diagonal.
pub fn mass_matrix(m : @model.MjModel, data : @kin.MjData) -> MassMatrix raise {
  let nv = m.nv
  let mat : Array[Double] = Array::make(nv * nv, 0.0)
  for b = 1; b < m.bodies.length(); b = b + 1 {
    let body = m.bodies[b]
    if body.mass <= 0.0 &&
      body.inertia.x <= 0.0 &&
      body.inertia.y <= 0.0 &&
      body.inertia.z <= 0.0 {
      continue
    }
    let jac = @kin.jac_body_com(m, data, b)
    let iw = @m3.rotate_inertia_mat(@m3.Mat3::diag(body.inertia), data.ximat[b])
    // Accumulate m_b * Jp^T Jp + Jr^T Iw Jr over symmetric upper triangle
    for i = 0; i < nv; i = i + 1 {
      let jpi = @m3.Vec3::new(jac.get_p(0, i), jac.get_p(1, i), jac.get_p(2, i))
      let jri = @m3.Vec3::new(jac.get_r(0, i), jac.get_r(1, i), jac.get_r(2, i))
      if jpi.norm_sq() == 0.0 && jri.norm_sq() == 0.0 {
        continue
      }
      let iw_jri = iw.mul_vec(jri)
      for j = i; j < nv; j = j + 1 {
        let jpj = @m3.Vec3::new(
          jac.get_p(0, j),
          jac.get_p(1, j),
          jac.get_p(2, j),
        )
        let jrj = @m3.Vec3::new(
          jac.get_r(0, j),
          jac.get_r(1, j),
          jac.get_r(2, j),
        )
        let contrib = body.mass * jpi.dot(jpj) + jrj.dot(iw_jri)
        if contrib != 0.0 {
          mat[i * nv + j] = mat[i * nv + j] + contrib
          if i != j {
            mat[j * nv + i] = mat[j * nv + i] + contrib
          }
        }
      }
    }
  }
  // Add joint armature to corresponding DOF diagonal entries
  for j in m.joints {
    if j.armature != 0.0 {
      let d0 = j.dof_adr
      let dn = j.joint_type.nv()
      for k = 0; k < dn; k = k + 1 {
        let idx = (d0 + k) * nv + (d0 + k)
        mat[idx] = mat[idx] + j.armature
      }
    }
  }
  { nv, data: mat, }
}

///|
/// Recursive Newton-Euler Algorithm (RNEA) computing inverse dynamics generalized forces:
/// `tau = M(q) * qacc + C(q, qvel) * qvel + g(q)` (including joint `armature * qacc`).
/// Setting `qacc = [0, ..., 0]` yields exact `data.qfrc_bias` matching MuJoCo 4.2.0.
pub fn rnea_inverse_dynamics(
  m : @model.MjModel,
  data : @kin.MjData,
  qvel : Array[Double],
  qacc : Array[Double],
) -> Array[Double] raise {
  let nv = m.nv
  if qvel.length() != nv || qacc.length() != nv {
    fail("qvel/qacc length mismatch with model.nv")
  }
  let nb = m.bodies.length()
  let omega : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  let vel : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  let alpha : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  let acc : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  // Featherstone gravity trick: world body accelerates upward by -gravity
  acc[0] = m.option.gravity.neg()
  // Forward pass: world-frame spatial velocities & accelerations at each body's COM (xipos[b])
  for b = 1; b < nb; b = b + 1 {
    let body = m.bodies[b]
    let p = body.parent_id
    let r_pb = data.xipos[b].sub(data.xipos[p])
    let mut w = omega[p]
    let mut v = vel[p].add(omega[p].cross(r_pb))
    let mut a_ang = alpha[p]
    let mut a_lin = acc[p]
      .add(alpha[p].cross(r_pb))
      .add(omega[p].cross(omega[p].cross(r_pb)))
    for j = body.jnt_start; j < body.jnt_start + body.jnt_num; j = j + 1 {
      let jnt = m.joints[j]
      let d = jnt.dof_adr
      let anchor = data.xanchor[j]
      let r_jb = data.xipos[b].sub(anchor)
      match jnt.joint_type {
        @model.Slide => {
          let u = data.xaxis[j]
          let dq = qvel[d]
          let ddq = qacc[d]
          let w_x_u = w.cross(u)
          v = v.add(u.scale(dq))
          a_lin = a_lin.add(u.scale(ddq)).add(w_x_u.scale(2.0 * dq))
        }
        @model.Hinge => {
          let u = data.xaxis[j]
          let dq = qvel[d]
          let ddq = qacc[d]
          // Velocity and acceleration of joint anchor before applying hinge
          let v_o = v.sub(w.cross(r_jb))
          let a_o = a_lin.sub(a_ang.cross(r_jb)).sub(w.cross(w.cross(r_jb)))
          let w_rel = u.scale(dq)
          let w_new = w.add(w_rel)
          let a_ang_new = a_ang.add(u.scale(ddq)).add(w.cross(w_rel))
          w = w_new
          a_ang = a_ang_new
          v = v_o.add(w.cross(r_jb))
          a_lin = a_o.add(a_ang.cross(r_jb)).add(w.cross(w.cross(r_jb)))
        }
        @model.Ball => {
          let rot = data.jnt_world_quat[j].to_mat3()
          let v_o = v.sub(w.cross(r_jb))
          let a_o = a_lin.sub(a_ang.cross(r_jb)).sub(w.cross(w.cross(r_jb)))
          let w_loc = rot.mul_vec(
            @m3.Vec3::new(qvel[d], qvel[d + 1], qvel[d + 2]),
          )
          let a_loc = rot.mul_vec(
            @m3.Vec3::new(qacc[d], qacc[d + 1], qacc[d + 2]),
          )
          let w_new = w.add(w_loc)
          let a_ang_new = a_ang.add(a_loc).add(w.cross(w_loc))
          w = w_new
          a_ang = a_ang_new
          v = v_o.add(w.cross(r_jb))
          a_lin = a_o.add(a_ang.cross(r_jb)).add(w.cross(w.cross(r_jb)))
        }
        @model.Free => {
          let rot = data.xmat[b]
          let v_o = @m3.Vec3::new(qvel[d], qvel[d + 1], qvel[d + 2])
          let a_o = @m3.Vec3::new(qacc[d], qacc[d + 1], qacc[d + 2]).sub(
            m.option.gravity,
          )
          w = rot.mul_vec(@m3.Vec3::new(qvel[d + 3], qvel[d + 4], qvel[d + 5]))
          a_ang = rot.mul_vec(
            @m3.Vec3::new(qacc[d + 3], qacc[d + 4], qacc[d + 5]),
          )
          v = v_o.add(w.cross(r_jb))
          a_lin = a_o.add(a_ang.cross(r_jb)).add(w.cross(w.cross(r_jb)))
        }
      }
    }
    omega[b] = w
    vel[b] = v
    alpha[b] = a_ang
    acc[b] = a_lin
  }
  // Net inertial wrench at each body's COM
  let force : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  let torque : Array[@m3.Vec3] = Array::make(nb, @m3.Vec3::zero())
  for b = 1; b < nb; b = b + 1 {
    let body = m.bodies[b]
    let iw = @m3.rotate_inertia_mat(@m3.Mat3::diag(body.inertia), data.ximat[b])
    force[b] = acc[b].scale(body.mass)
    torque[b] = iw.mul_vec(alpha[b]).add(omega[b].cross(iw.mul_vec(omega[b])))
  }
  // Backward pass: project wrenches onto joint DOFs and propagate to parent COM
  let qfrc : Array[Double] = Array::make(nv, 0.0)
  for b = nb - 1; b >= 1; b = b - 1 {
    let body = m.bodies[b]
    let fb = force[b]
    let tb = torque[b]
    for j = body.jnt_start; j < body.jnt_start + body.jnt_num; j = j + 1 {
      let jnt = m.joints[j]
      let d = jnt.dof_adr
      let r_jb = data.xipos[b].sub(data.xanchor[j])
      let t_anchor = tb.add(r_jb.cross(fb))
      match jnt.joint_type {
        @model.Slide => qfrc[d] = data.xaxis[j].dot(fb) + jnt.armature * qacc[d]
        @model.Hinge =>
          qfrc[d] = data.xaxis[j].dot(t_anchor) + jnt.armature * qacc[d]
        @model.Ball => {
          let rot = data.jnt_world_quat[j].to_mat3()
          let loc = rot.transpose().mul_vec(t_anchor)
          qfrc[d + 0] = loc.x + jnt.armature * qacc[d + 0]
          qfrc[d + 1] = loc.y + jnt.armature * qacc[d + 1]
          qfrc[d + 2] = loc.z + jnt.armature * qacc[d + 2]
        }
        @model.Free => {
          qfrc[d + 0] = fb.x + jnt.armature * qacc[d + 0]
          qfrc[d + 1] = fb.y + jnt.armature * qacc[d + 1]
          qfrc[d + 2] = fb.z + jnt.armature * qacc[d + 2]
          let loc = data.xmat[b].transpose().mul_vec(t_anchor)
          qfrc[d + 3] = loc.x + jnt.armature * qacc[d + 3]
          qfrc[d + 4] = loc.y + jnt.armature * qacc[d + 4]
          qfrc[d + 5] = loc.z + jnt.armature * qacc[d + 5]
        }
      }
    }
    let p = body.parent_id
    if p > 0 {
      let r_pb = data.xipos[b].sub(data.xipos[p])
      force[p] = force[p].add(fb)
      torque[p] = torque[p].add(tb).add(r_pb.cross(fb))
    }
  }
  qfrc
}

///|
/// Compute MuJoCo `data.qfrc_bias` (gravity + Coriolis + centrifugal generalized bias forces).
pub fn rnea_bias(
  m : @model.MjModel,
  data : @kin.MjData,
  qvel : Array[Double],
) -> Array[Double] raise {
  let zero_acc : Array[Double] = Array::make(m.nv, 0.0)
  rnea_inverse_dynamics(m, data, qvel, zero_acc)
}

///|
/// Compute pure gravity torque `g(q)` (`qvel = 0`, `qacc = 0`).
pub fn gravity_forces(
  m : @model.MjModel,
  data : @kin.MjData,
) -> Array[Double] raise {
  let zeros : Array[Double] = Array::make(m.nv, 0.0)
  rnea_inverse_dynamics(m, data, zeros, zeros)
}
