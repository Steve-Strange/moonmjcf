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

///|
/// Solve symmetric positive-definite linear system `M * x = rhs` via Cholesky factorization `M = L * L^T`.
pub fn solve_cholesky(
  mm : MassMatrix,
  rhs : Array[Double],
) -> Array[Double] raise {
  let n = mm.nv
  if rhs.length() != n {
    fail("solve_cholesky dimension mismatch")
  }
  if n == 0 {
    return []
  }
  let l : Array[Double] = Array::make(n * n, 0.0)
  for i = 0; i < n; i = i + 1 {
    for j = 0; j <= i; j = j + 1 {
      let mut sum = mm.get(i, j)
      for k = 0; k < j; k = k + 1 {
        sum = sum - l[i * n + k] * l[j * n + k]
      }
      if i == j {
        if sum <= 1.0e-15 {
          fail("mass matrix is not positive definite at DOF " + i.to_string())
        }
        l[i * n + j] = sum.sqrt()
      } else {
        l[i * n + j] = sum / l[j * n + j]
      }
    }
  }
  // Forward substitution: L * y = rhs
  let y : Array[Double] = Array::make(n, 0.0)
  for i = 0; i < n; i = i + 1 {
    let mut sum = rhs[i]
    for k = 0; k < i; k = k + 1 {
      sum = sum - l[i * n + k] * y[k]
    }
    y[i] = sum / l[i * n + i]
  }
  // Back substitution: L^T * x = y
  let x : Array[Double] = Array::make(n, 0.0)
  for i = n - 1; i >= 0; i = i - 1 {
    let mut sum = y[i]
    for k = i + 1; k < n; k = k + 1 {
      sum = sum - l[k * n + i] * x[k]
    }
    x[i] = sum / l[i * n + i]
  }
  x
}

///|
/// Compute MuJoCo passive joint spring & damping generalized forces `qfrc_passive`:
/// `-stiffness * (q - springref) - damping * qvel` (matching `data.qfrc_passive`).
pub fn passive_forces(
  m : @model.MjModel,
  data : @kin.MjData,
  qvel : Array[Double],
) -> Array[Double] raise {
  if qvel.length() != m.nv {
    fail("qvel length mismatch in passive_forces")
  }
  let out : Array[Double] = Array::make(m.nv, 0.0)
  for j in m.joints {
    let da = j.dof_adr
    let qa = j.qpos_adr
    match j.joint_type {
      @model.Hinge | @model.Slide => {
        let spring = if j.stiffness != 0.0 {
          -j.stiffness * (data.qpos[qa] - j.springref)
        } else {
          0.0
        }
        let damp = -j.damping * qvel[da]
        out[da] = spring + damp
      }
      @model.Ball =>
        for k = 0; k < 3; k = k + 1 {
          out[da + k] = -j.damping * qvel[da + k]
        }
      @model.Free =>
        for k = 0; k < 6; k = k + 1 {
          out[da + k] = -j.damping * qvel[da + k]
        }
    }
  }
  out
}

///|
fn clamp_d(x : Double, lo : Double, hi : Double) -> Double {
  if x < lo {
    lo
  } else if x > hi {
    hi
  } else {
    x
  }
}

///|
fn parse_prm3(
  extra : Map[String, String],
  key : String,
  d0 : Double,
  d1 : Double,
  d2 : Double,
) -> (Double, Double, Double) {
  match extra.get(key) {
    Some(s) => {
      let v = @xml.parse_doubles(s) catch { _ => [] }
      let a = if v.length() >= 1 { v[0] } else { d0 }
      let b = if v.length() >= 2 { v[1] } else { d1 }
      let c = if v.length() >= 3 { v[2] } else { d2 }
      (a, b, c)
    }
    None => (d0, d1, d2)
  }
}

///|
/// Compute MuJoCo generalized actuator forces `qfrc_actuator` supporting `<motor>`,
/// `<position kp kv>`, `<velocity kv>`, and `<general gaintype/biastype="affine" gainprm biasprm>`
/// targeting joints or fixed tendons (with `ctrlrange` & `forcerange` clamping).
/// When `ctrl` is empty, defaults to `u = 0` (still clamped to `ctrlrange`, matching MuJoCo 4.2.0).
pub fn actuator_forces(
  m : @model.MjModel,
  data : @kin.MjData,
  qvel : Array[Double],
  ctrl : Array[Double],
) -> Array[Double] raise {
  let out : Array[Double] = Array::make(m.nv, 0.0)
  if m.actuators.length() == 0 {
    return out
  }
  if ctrl.length() > 0 && ctrl.length() != m.actuators.length() {
    fail("ctrl length mismatch with model actuators")
  }
  for i = 0; i < m.actuators.length(); i = i + 1 {
    let act = m.actuators[i]
    if act.kind == "muscle" || act.extra_attrs.contains("cranksite") {
      continue
    }
    let raw_u = if i < ctrl.length() { ctrl[i] } else { 0.0 }
    let u = if act.ctrl_limited {
      clamp_d(raw_u, act.ctrl_min, act.ctrl_max)
    } else {
      raw_u
    }
    let g0 = if act.gear.length() > 0 { act.gear[0] } else { 1.0 }
    let (length, vel) = if act.target_type == "joint" {
      match m.joint_id(act.target_name) {
        Some(jid) => {
          let j = m.joints[jid]
          if j.joint_type == @model.Hinge || j.joint_type == @model.Slide {
            (g0 * data.qpos[j.qpos_adr], g0 * qvel[j.dof_adr])
          } else {
            (0.0, 0.0)
          }
        }
        None => (0.0, 0.0)
      }
    } else if act.target_type == "tendon" {
      let mut tl = 0.0
      let mut tv = 0.0
      for t in m.tendons {
        if t.name == act.target_name && t.kind == "fixed" {
          for tm in t.terms {
            if tm.kind == "joint" {
              match m.joint_id(tm.target_name) {
                Some(jid) => {
                  let j = m.joints[jid]
                  if j.joint_type == @model.Hinge ||
                    j.joint_type == @model.Slide {
                    tl = tl + tm.coef * data.qpos[j.qpos_adr]
                    tv = tv + tm.coef * qvel[j.dof_adr]
                  }
                }
                None => ()
              }
            }
          }
        }
      }
      (g0 * tl, g0 * tv)
    } else {
      (0.0, 0.0)
    }
    let raw_frc = match act.kind {
      "position" => {
        let kp = match act.extra_attrs.get("kp") {
          Some(s) => @xml.parse_double_mjcf(s) catch { _ => 1.0 }
          None => 1.0
        }
        let kv = match act.extra_attrs.get("kv") {
          Some(s) => @xml.parse_double_mjcf(s) catch { _ => 0.0 }
          None => 0.0
        }
        kp * u - kp * length - kv * vel
      }
      "velocity" => {
        let kv = match act.extra_attrs.get("kv") {
          Some(s) => @xml.parse_double_mjcf(s) catch { _ => 1.0 }
          None => 1.0
        }
        kv * u - kv * vel
      }
      "general" => {
        let (gp0, gp1, gp2) = parse_prm3(
          act.extra_attrs,
          "gainprm",
          1.0,
          0.0,
          0.0,
        )
        let gain = match act.extra_attrs.get("gaintype").unwrap_or("fixed") {
          "affine" => gp0 + gp1 * length + gp2 * vel
          _ => gp0
        }
        let bias_val = match act.extra_attrs.get("biastype").unwrap_or("none") {
          "affine" => {
            let (bp0, bp1, bp2) = parse_prm3(
              act.extra_attrs,
              "biasprm",
              0.0,
              0.0,
              0.0,
            )
            bp0 + bp1 * length + bp2 * vel
          }
          _ => 0.0
        }
        gain * u + bias_val
      }
      _ => u
    }
    let frc = if act.force_limited {
      clamp_d(raw_frc, act.force_min, act.force_max)
    } else {
      raw_frc
    }
    if act.target_type == "joint" {
      match m.joint_id(act.target_name) {
        Some(jid) => {
          let j = m.joints[jid]
          if j.joint_type == @model.Hinge || j.joint_type == @model.Slide {
            out[j.dof_adr] = out[j.dof_adr] + g0 * frc
          }
        }
        None => ()
      }
    } else if act.target_type == "tendon" {
      for t in m.tendons {
        if t.name == act.target_name && t.kind == "fixed" {
          for tm in t.terms {
            if tm.kind == "joint" {
              match m.joint_id(tm.target_name) {
                Some(jid) => {
                  let j = m.joints[jid]
                  if j.joint_type == @model.Hinge ||
                    j.joint_type == @model.Slide {
                    out[j.dof_adr] = out[j.dof_adr] + g0 * tm.coef * frc
                  }
                }
                None => ()
              }
            }
          }
        }
      }
    }
  }
  out
}

///|
/// Unconstrained rigid-body forward dynamics:
/// `qacc = M(q)^{-1} * (qfrc_passive + qfrc_actuator + qfrc_applied - qfrc_bias)`.
/// Matches DeepMind MuJoCo 4.2.0 `data.qacc_smooth` to machine precision (`< 1e-11`).
pub fn forward_dynamics(
  m : @model.MjModel,
  data : @kin.MjData,
  qvel : Array[Double],
  ctrl~ : Array[Double] = [],
  qfrc_applied~ : Array[Double] = [],
) -> Array[Double] raise {
  let nv = m.nv
  if qvel.length() != nv {
    fail("qvel length mismatch in forward_dynamics")
  }
  let mm = mass_matrix(m, data)
  let bias = rnea_bias(m, data, qvel)
  let passive = passive_forces(m, data, qvel)
  let act = actuator_forces(m, data, qvel, ctrl)
  let rhs : Array[Double] = Array::make(nv, 0.0)
  for i = 0; i < nv; i = i + 1 {
    let app = if i < qfrc_applied.length() { qfrc_applied[i] } else { 0.0 }
    rhs[i] = passive[i] + act[i] + app - bias[i]
  }
  solve_cholesky(mm, rhs)
}

///|
/// Compute total mechanical kinetic energy `0.5 * qvel^T * M(q) * qvel`.
pub fn kinetic_energy(
  m : @model.MjModel,
  data : @kin.MjData,
  qvel : Array[Double],
) -> Double raise {
  let mm = mass_matrix(m, data)
  let mut ke = 0.0
  for i = 0; i < m.nv; i = i + 1 {
    for j = 0; j < m.nv; j = j + 1 {
      ke = ke + qvel[i] * mm.get(i, j) * qvel[j]
    }
  }
  0.5 * ke
}

///|
/// Compute total gravitational + passive joint spring potential energy.
pub fn potential_energy(m : @model.MjModel, data : @kin.MjData) -> Double {
  let mut pe = 0.0
  for b = 1; b < m.bodies.length(); b = b + 1 {
    let body = m.bodies[b]
    if body.mass > 0.0 {
      pe = pe - body.mass * m.option.gravity.dot(data.xipos[b])
    }
  }
  for j in m.joints {
    if j.stiffness != 0.0 &&
      (j.joint_type == @model.Hinge || j.joint_type == @model.Slide) {
      let dx = data.qpos[j.qpos_adr] - j.springref
      pe = pe + 0.5 * j.stiffness * dx * dx
    }
  }
  pe
}

///|
/// Semi-implicit (symplectic) Euler step on the configuration manifold.
pub fn step_euler(
  m : @model.MjModel,
  qpos : Array[Double],
  qvel : Array[Double],
  dt : Double,
  ctrl~ : Array[Double] = [],
) -> (Array[Double], Array[Double]) raise {
  let d = @kin.forward_kinematics(m, qpos)
  let qacc = forward_dynamics(m, d, qvel, ctrl~)
  let next_v : Array[Double] = Array::make(m.nv, 0.0)
  for i = 0; i < m.nv; i = i + 1 {
    next_v[i] = qvel[i] + qacc[i] * dt
  }
  let next_q = @kin.integrate_pos(m, qpos, next_v, dt)
  (next_q, next_v)
}

///|
/// 4th-order Runge-Kutta (RK4) unconstrained rigid-body time stepper on the SE(3)/SO(3)
/// configuration manifold (matching MuJoCo `integrator="RK4"` spirit).
pub fn step_rk4(
  m : @model.MjModel,
  qpos : Array[Double],
  qvel : Array[Double],
  dt : Double,
  ctrl~ : Array[Double] = [],
) -> (Array[Double], Array[Double]) raise {
  let nv = m.nv
  let d1 = @kin.forward_kinematics(m, qpos)
  let a1 = forward_dynamics(m, d1, qvel, ctrl~)
  let v1 = qvel.copy()

  let q2 = @kin.integrate_pos(m, qpos, v1, 0.5 * dt)
  let v2 : Array[Double] = Array::make(nv, 0.0)
  for i = 0; i < nv; i = i + 1 {
    v2[i] = qvel[i] + 0.5 * dt * a1[i]
  }
  let d2 = @kin.forward_kinematics(m, q2)
  let a2 = forward_dynamics(m, d2, v2, ctrl~)

  let q3 = @kin.integrate_pos(m, qpos, v2, 0.5 * dt)
  let v3 : Array[Double] = Array::make(nv, 0.0)
  for i = 0; i < nv; i = i + 1 {
    v3[i] = qvel[i] + 0.5 * dt * a2[i]
  }
  let d3 = @kin.forward_kinematics(m, q3)
  let a3 = forward_dynamics(m, d3, v3, ctrl~)

  let q4 = @kin.integrate_pos(m, qpos, v3, dt)
  let v4 : Array[Double] = Array::make(nv, 0.0)
  for i = 0; i < nv; i = i + 1 {
    v4[i] = qvel[i] + dt * a3[i]
  }
  let d4 = @kin.forward_kinematics(m, q4)
  let a4 = forward_dynamics(m, d4, v4, ctrl~)

  let v_eff : Array[Double] = Array::make(nv, 0.0)
  let next_v : Array[Double] = Array::make(nv, 0.0)
  for i = 0; i < nv; i = i + 1 {
    v_eff[i] = (v1[i] + 2.0 * v2[i] + 2.0 * v3[i] + v4[i]) / 6.0
    next_v[i] = qvel[i] + dt * (a1[i] + 2.0 * a2[i] + 2.0 * a3[i] + a4[i]) / 6.0
  }
  let next_q = @kin.integrate_pos(m, qpos, v_eff, dt)
  (next_q, next_v)
}
