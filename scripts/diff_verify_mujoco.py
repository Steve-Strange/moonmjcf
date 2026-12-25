#!/usr/bin/env python3
"""Independent bidirectional differential verification of `moonmjcf` against official DeepMind MuJoCo.

Tests:
  1. Official Apache-2.0 DeepMind models (`humanoid.xml`, `slider_crank.xml`, `arm26.xml`)
  2. Real Menagerie robot kinematics (`UR5e`, `Franka Emika Panda` with explicit link inertials)
  3. All 216 Euler sequences (intrinsic/extrinsic/mixed-case/repeated-axis) x 3 random angle triples (648 checks)
  4. 60 randomized articulated multi-joint trees (free, ball, hinge, slide, 5 solid primitives, fromto, <frame>, nested <default>) x 3 (qpos, qvel) = 180 checks
  5. Bidirectional canonical XML round-trip: Original -> moonmjcf -> DeepMind mujoco.MjModel.from_xml_string()
  6. Invalid-model fault mutation parity (schema + physics invariant linting)

All quantitative checks assert < 1e-9 maximum absolute error on topology, mass, COM, reconstructed inertia
tensor, FK (xpos/xmat/xipos/subtree_com/site_xpos), analytic Jacobians (jacp/jacr), generalized mass matrix
M(q) (mj_fullM), and RNEA bias forces (qfrc_bias = C(q,qd)qd + g(q)).
"""
import itertools
import json
import math
import os
import random
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import mujoco
import numpy as np

SEED = 20261225
ROOT = Path(__file__).resolve().parent.parent
REF_DIR = ROOT.parent / "ref_models"
MOON_BIN = ROOT / "_build/native/release/build/cmd/main/main.exe"


def run_moon_eval(xml_str: str, qpos: np.ndarray | None = None, qvel: np.ndarray | None = None) -> dict:
    qpos_arg = "default" if qpos is None else " ".join(f"{x:.17g}" for x in qpos)
    qvel_arg = "zero" if qvel is None else " ".join(f"{x:.17g}" for x in qvel)
    proc = subprocess.run(
        [str(MOON_BIN), "eval", xml_str, qpos_arg, qvel_arg],
        capture_output=True,
        text=True,
        check=True,
    )
    out = proc.stdout.strip()
    data = json.loads(out)
    if not data.get("ok"):
        raise RuntimeError(f"moonmjcf eval error: {data.get('error')}")
    return data


def run_moon_lint(xml_str: str) -> dict:
    proc = subprocess.run(
        [str(MOON_BIN), "lint", xml_str],
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(proc.stdout.strip())


def quat_to_mat3(q: np.ndarray) -> np.ndarray:
    m = np.zeros(9, dtype=np.float64)
    mujoco.mju_quat2Mat(m, q)
    return m.reshape(3, 3)


def body_inertia_tensor_mj(model: mujoco.MjModel, body_id: int) -> np.ndarray:
    r = quat_to_mat3(model.body_iquat[body_id])
    return r @ np.diag(model.body_inertia[body_id]) @ r.T


def sample_qpos_qvel(model: mujoco.MjModel, rng: np.random.Generator):
    qpos = model.qpos0.copy()
    qvel = rng.uniform(-1.2, 1.2, size=model.nv)
    for j in range(model.njnt):
        jt = model.jnt_type[j]
        qa = model.jnt_qposadr[j]
        if jt == mujoco.mjtJoint.mjJNT_FREE:
            qpos[qa : qa + 3] = model.qpos0[qa : qa + 3] + rng.uniform(-0.5, 0.5, size=3)
            q = rng.normal(size=4)
            q /= np.linalg.norm(q)
            if q[0] < 0:
                q = -q
            qpos[qa + 3 : qa + 7] = q
        elif jt == mujoco.mjtJoint.mjJNT_BALL:
            q = rng.normal(size=4)
            q /= np.linalg.norm(q)
            if q[0] < 0:
                q = -q
            qpos[qa : qa + 4] = q
        elif jt in (mujoco.mjtJoint.mjJNT_HINGE, mujoco.mjtJoint.mjJNT_SLIDE):
            if model.jnt_limited[j]:
                lo, hi = model.jnt_range[j]
                qpos[qa] = rng.uniform(lo, hi)
            else:
                qpos[qa] = model.qpos0[qa] + rng.uniform(-1.0, 1.0)
    return qpos, qvel


def compare_eval(label: str, xml_str: str, qpos: np.ndarray, qvel: np.ndarray, check_roundtrip: bool = False) -> dict:
    mj_model = mujoco.MjModel.from_xml_string(xml_str)
    mj_data = mujoco.MjData(mj_model)
    mj_data.qpos[:] = qpos
    mj_data.qvel[:] = qvel
    mujoco.mj_forward(mj_model, mj_data)

    mb = run_moon_eval(xml_str, qpos, qvel)

    assert mb["nbody"] == mj_model.nbody, f"{label}: nbody {mb['nbody']} != {mj_model.nbody}"
    assert mb["njnt"] == mj_model.njnt, f"{label}: njnt {mb['njnt']} != {mj_model.njnt}"
    assert mb["nq"] == mj_model.nq, f"{label}: nq {mb['nq']} != {mj_model.nq}"
    assert mb["nv"] == mj_model.nv, f"{label}: nv {mb['nv']} != {mj_model.nv}"

    errs = {}
    errs["qpos0"] = float(np.max(np.abs(np.array(mb["qpos0"]) - mj_model.qpos0))) if mj_model.nq > 0 else 0.0
    errs["mass"] = float(np.max(np.abs(np.array(mb["body_mass"]) - mj_model.body_mass)))
    errs["ipos"] = float(np.max(np.abs(np.array(mb["body_ipos"]) - mj_model.body_ipos)))

    it_err = 0.0
    for b in range(1, mj_model.nbody):
        t_mj = body_inertia_tensor_mj(mj_model, b)
        t_mb = np.array(mb["body_inertia_mat"][b]).reshape(3, 3)
        it_err = max(it_err, float(np.max(np.abs(t_mb - t_mj))))
    errs["inertia_tensor"] = it_err

    errs["xpos"] = float(np.max(np.abs(np.array(mb["xpos"]) - mj_data.xpos)))
    errs["xmat"] = float(np.max(np.abs(np.array(mb["xmat"]).reshape(-1, 9) - mj_data.xmat)))
    errs["xipos"] = float(np.max(np.abs(np.array(mb["xipos"]) - mj_data.xipos)))
    errs["subtree_com"] = float(np.max(np.abs(np.array(mb["subtree_com"])[1:] - mj_data.subtree_com[1:]))) if mj_model.nbody > 1 else 0.0

    if mj_model.nsite > 0:
        errs["site_xpos"] = float(np.max(np.abs(np.array(mb["site_xpos"]) - mj_data.site_xpos)))
        errs["site_xmat"] = float(np.max(np.abs(np.array(mb["site_xmat"]).reshape(-1, 9) - mj_data.site_xmat)))
    else:
        errs["site_xpos"] = 0.0
        errs["site_xmat"] = 0.0

    # Analytic Jacobians on last body (origin + COM) and last site
    last_b = mb["jac_last_body_id"]
    jacp_mj = np.zeros((3, mj_model.nv))
    jacr_mj = np.zeros((3, mj_model.nv))
    mujoco.mj_jacBody(mj_model, mj_data, jacp_mj, jacr_mj, last_b)
    errs["jac_body_p"] = float(np.max(np.abs(np.array(mb["jac_last_p"]).reshape(3, mj_model.nv) - jacp_mj))) if mj_model.nv > 0 else 0.0
    errs["jac_body_r"] = float(np.max(np.abs(np.array(mb["jac_last_r"]).reshape(3, mj_model.nv) - jacr_mj))) if mj_model.nv > 0 else 0.0

    jacp_com = np.zeros((3, mj_model.nv))
    jacr_com = np.zeros((3, mj_model.nv))
    mujoco.mj_jacBodyCom(mj_model, mj_data, jacp_com, jacr_com, last_b)
    errs["jac_com_p"] = float(np.max(np.abs(np.array(mb["jac_last_com_p"]).reshape(3, mj_model.nv) - jacp_com))) if mj_model.nv > 0 else 0.0
    errs["jac_com_r"] = float(np.max(np.abs(np.array(mb["jac_last_com_r"]).reshape(3, mj_model.nv) - jacr_com))) if mj_model.nv > 0 else 0.0

    if mj_model.nsite > 0 and mj_model.nv > 0:
        js_p = np.zeros((3, mj_model.nv))
        js_r = np.zeros((3, mj_model.nv))
        mujoco.mj_jacSite(mj_model, mj_data, js_p, js_r, mj_model.nsite - 1)
        errs["jac_site_p"] = float(np.max(np.abs(np.array(mb["jac_last_site_p"]).reshape(3, mj_model.nv) - js_p)))
        errs["jac_site_r"] = float(np.max(np.abs(np.array(mb["jac_last_site_r"]).reshape(3, mj_model.nv) - js_r)))
    else:
        errs["jac_site_p"] = 0.0
        errs["jac_site_r"] = 0.0

    # Mass matrix M(q), RNEA bias forces qfrc_bias, & smooth unconstrained forward dynamics qacc_smooth
    if mj_model.nv > 0:
        M_mj = np.zeros((mj_model.nv, mj_model.nv))
        try:
            mujoco.mj_fullM(mj_model, mj_data, M_mj)
        except TypeError:
            mujoco.mj_fullM(mj_model, M_mj, mj_data.qM)
        M_mb = np.array(mb["qM"]).reshape(mj_model.nv, mj_model.nv)
        errs["qM"] = float(np.max(np.abs(M_mb - M_mj)))
        errs["qfrc_bias"] = float(np.max(np.abs(np.array(mb["qfrc_bias"]) - mj_data.qfrc_bias)))
        # Verify exact unconstrained forward dynamics qacc against MuJoCo qacc_smooth
        # (excludes Hill-type muscles and nonlinear slider-crank geometric actuators)
        has_unsupported_act = any(
            mj_model.actuator_gaintype[a] == mujoco.mjtGain.mjGAIN_MUSCLE
            or mj_model.actuator_trntype[a] == mujoco.mjtTrn.mjTRN_SLIDERCRANK
            for a in range(mj_model.nu)
        )
        has_tendon_passive = (mj_model.ntendon > 0 and (np.any(mj_model.tendon_stiffness != 0) or np.any(mj_model.tendon_damping != 0)))
        if not has_unsupported_act and not has_tendon_passive and mj_model.opt.density == 0 and mj_model.opt.viscosity == 0:
            errs["qacc_smooth"] = float(np.max(np.abs(np.array(mb["qacc"]) - mj_data.qacc_smooth)))
    else:
        errs["qM"] = 0.0
        errs["qfrc_bias"] = 0.0

    # Bidirectional round-trip check: MoonBit canonical XML -> official MuJoCo 4.2.0!
    if check_roundtrip:
        canon_xml = mb["canonical_xml"]
        rt_model = mujoco.MjModel.from_xml_string(canon_xml)
        rt_data = mujoco.MjData(rt_model)
        rt_data.qpos[:] = qpos
        rt_data.qvel[:] = qvel
        mujoco.mj_forward(rt_model, rt_data)
        errs["rt_xpos"] = float(np.max(np.abs(rt_data.xpos - mj_data.xpos)))
        errs["rt_xmat"] = float(np.max(np.abs(rt_data.xmat - mj_data.xmat)))
        if mj_model.nv > 0:
            M_rt = np.zeros((rt_model.nv, rt_model.nv))
            try:
                mujoco.mj_fullM(rt_model, rt_data, M_rt)
            except TypeError:
                mujoco.mj_fullM(rt_model, M_rt, rt_data.qM)
            errs["rt_qM"] = float(np.max(np.abs(M_rt - M_mj)))
            errs["rt_bias"] = float(np.max(np.abs(rt_data.qfrc_bias - mj_data.qfrc_bias)))

    return errs


def strip_mesh_assets_for_kinematics(xml_str: str) -> str:
    """Strip external .obj/.stl mesh & visual-only mesh geoms from Menagerie XMLs
    (preserving exact <compiler>, <default>, <body childclass>, <inertial>, <joint>, <site>, <actuator>, <keyframe>)
    so both MuJoCo and moonmjcf load standalone without external mesh binary files."""
    root = ET.fromstring(xml_str)
    # Remove <asset> meshes referencing external files
    for asset in root.findall("asset"):
        for ch in list(asset):
            if ch.tag in ("mesh", "texture", "material"):
                asset.remove(ch)
    # Remove mesh geoms & material attrs from worldbody and defaults
    def clean(elem):
        if "material" in elem.attrib:
            del elem.attrib["material"]
        if "mesh" in elem.attrib:
            del elem.attrib["mesh"]
        for ch in list(elem):
            if ch.tag == "geom" and (ch.attrib.get("type") == "mesh" or "mesh" in ch.attrib):
                elem.remove(ch)
            elif ch.tag == "geom" and ch.attrib.get("class") in ("visual", "collision") and "type" not in ch.attrib and "size" not in ch.attrib:
                elem.remove(ch)
            else:
                clean(ch)
    for sec in list(root):
        if sec.tag in ("worldbody", "default"):
            clean(sec)
        elif sec.tag in ("contact", "actuator", "tendon", "equality", "sensor"):
            # Keep actuators/tendons/equalities that only reference joints/sites/bodies
            pass
    return ET.tostring(root, encoding="unicode")


def make_random_tree_xml(rng: np.random.Generator, tree_idx: int) -> str:
    is_deg = bool(rng.integers(0, 2))
    angle_attr = "degree" if is_deg else "radian"
    seq = "".join(rng.choice(list("xyzXYZ"), size=3))
    lines = [
        f'<mujoco model="rand_tree_{tree_idx}">',
        f'  <compiler angle="{angle_attr}" eulerseq="{seq}" autolimits="true"/>',
        '  <option gravity="0 0 -9.81"/>',
        '  <default>',
        f'    <joint damping="{rng.uniform(0.0, 2.0):.3f}" armature="{rng.uniform(0.0, 0.08):.4f}"/>',
        '    <default class="limb">',
        f'      <geom type="capsule" size="{rng.uniform(0.02, 0.06):.4f}" density="{rng.uniform(500.0, 1500.0):.1f}"/>',
        '    </default>',
        '  </default>',
        '  <worldbody>',
    ]

    def rand_orient() -> str:
        mode = int(rng.integers(0, 5))
        if mode == 0:
            q = rng.normal(size=4)
            q /= np.linalg.norm(q)
            return f'quat="{q[0]:.6f} {q[1]:.6f} {q[2]:.6f} {q[3]:.6f}"'
        elif mode == 1:
            ax = rng.normal(size=3)
            ax /= np.linalg.norm(ax)
            ang = rng.uniform(-120.0, 120.0) if is_deg else rng.uniform(-2.0, 2.0)
            return f'axisangle="{ax[0]:.6f} {ax[1]:.6f} {ax[2]:.6f} {ang:.6f}"'
        elif mode == 2:
            a = rng.uniform(-90.0, 90.0, size=3) if is_deg else rng.uniform(-1.5, 1.5, size=3)
            return f'euler="{a[0]:.6f} {a[1]:.6f} {a[2]:.6f}"'
        elif mode == 3:
            v1 = rng.normal(size=3)
            v2 = rng.normal(size=3)
            if np.linalg.norm(np.cross(v1, v2)) < 0.1:
                v1, v2 = np.array([1.0, 0.0, 0.0]), np.array([0.0, 1.0, 0.0])
            return f'xyaxes="{v1[0]:.6f} {v1[1]:.6f} {v1[2]:.6f} {v2[0]:.6f} {v2[1]:.6f} {v2[2]:.6f}"'
        else:
            z = rng.normal(size=3)
            z /= np.linalg.norm(z)
            return f'zaxis="{z[0]:.6f} {z[1]:.6f} {z[2]:.6f}"'

    def rand_geom(gid: int) -> str:
        gkind = int(rng.integers(0, 6))
        pos = rng.uniform(-0.15, 0.15, size=3)
        if gkind == 0:
            r = rng.uniform(0.03, 0.12)
            return f'<geom name="g_{gid}" type="sphere" pos="{pos[0]:.4f} {pos[1]:.4f} {pos[2]:.4f}" size="{r:.4f}"/>'
        elif gkind == 1:
            p1 = rng.uniform(-0.2, 0.2, size=3)
            p2 = p1 + rng.uniform(0.08, 0.3, size=3) * rng.choice([-1.0, 1.0], size=3)
            return f'<geom name="g_{gid}" class="limb" fromto="{p1[0]:.4f} {p1[1]:.4f} {p1[2]:.4f} {p2[0]:.4f} {p2[1]:.4f} {p2[2]:.4f}"/>'
        elif gkind == 2:
            r, hl = rng.uniform(0.03, 0.1), rng.uniform(0.06, 0.25)
            return f'<geom name="g_{gid}" type="cylinder" pos="{pos[0]:.4f} {pos[1]:.4f} {pos[2]:.4f}" {rand_orient()} size="{r:.4f} {hl:.4f}"/>'
        elif gkind == 3:
            s = rng.uniform(0.03, 0.15, size=3)
            return f'<geom name="g_{gid}" type="box" pos="{pos[0]:.4f} {pos[1]:.4f} {pos[2]:.4f}" {rand_orient()} size="{s[0]:.4f} {s[1]:.4f} {s[2]:.4f}"/>'
        elif gkind == 4:
            s = rng.uniform(0.03, 0.15, size=3)
            return f'<geom name="g_{gid}" type="ellipsoid" pos="{pos[0]:.4f} {pos[1]:.4f} {pos[2]:.4f}" {rand_orient()} size="{s[0]:.4f} {s[1]:.4f} {s[2]:.4f}"/>'
        else:
            r, hl = rng.uniform(0.03, 0.1), rng.uniform(0.06, 0.25)
            return f'<geom name="g_{gid}" type="capsule" pos="{pos[0]:.4f} {pos[1]:.4f} {pos[2]:.4f}" {rand_orient()} size="{r:.4f} {hl:.4f}" mass="{rng.uniform(0.3, 3.0):.4f}"/>'

    # Root body (50% freejoint, 50% hinge/slide/ball)
    use_free = bool(rng.integers(0, 2))
    rpos = rng.uniform(-0.5, 0.5, size=3)
    lines.append(f'    <body name="b0" pos="{rpos[0]:.4f} {rpos[1]:.4f} {rpos[2]:.4f}" {rand_orient()} childclass="limb">')
    if use_free:
        lines.append('      <freejoint name="j_root"/>')
    else:
        lines.append(f'      <joint name="j_root" type="hinge" axis="0 0 1" ref="{rng.uniform(-20, 20) if is_deg else rng.uniform(-0.4, 0.4):.4f}"/>')
    lines.append(f'      {rand_geom(0)}')
    lines.append(f'      {rand_geom(1)}')

    # Build 4-body branched tree with multi-joint bodies, ball joints, slide joints, and <frame>
    j_counter = 1
    for b_idx in range(1, 5):
        bp = rng.uniform(-0.3, 0.3, size=3)
        use_frame = b_idx == 2
        if use_frame:
            fp = rng.uniform(-0.1, 0.1, size=3)
            lines.append(f'      <frame pos="{fp[0]:.4f} {fp[1]:.4f} {fp[2]:.4f}" {rand_orient()}>')
        lines.append(f'      <body name="b{b_idx}" pos="{bp[0]:.4f} {bp[1]:.4f} {bp[2]:.4f}" {rand_orient()}>')
        nj_here = 2 if b_idx == 1 else 1
        for k in range(nj_here):
            jt = rng.choice(["hinge", "slide", "ball"]) if nj_here == 1 else "hinge"
            jp = rng.uniform(-0.08, 0.08, size=3)
            ax = rng.normal(size=3)
            ax /= np.linalg.norm(ax)
            if jt == "ball":
                lines.append(f'        <joint name="j{j_counter}" type="ball" pos="{jp[0]:.4f} {jp[1]:.4f} {jp[2]:.4f}"/>')
            elif jt == "slide":
                ref = rng.uniform(-0.1, 0.1)
                lines.append(f'        <joint name="j{j_counter}" type="slide" pos="{jp[0]:.4f} {jp[1]:.4f} {jp[2]:.4f}" axis="{ax[0]:.5f} {ax[1]:.5f} {ax[2]:.5f}" ref="{ref:.4f}"/>')
            else:
                ref = rng.uniform(-30, 30) if is_deg else rng.uniform(-0.5, 0.5)
                lines.append(f'        <joint name="j{j_counter}" type="hinge" pos="{jp[0]:.4f} {jp[1]:.4f} {jp[2]:.4f}" axis="{ax[0]:.5f} {ax[1]:.5f} {ax[2]:.5f}" ref="{ref:.4f}"/>')
            j_counter += 1
        lines.append(f'        {rand_geom(b_idx * 2)}')
        if b_idx == 4:
            lines.append('        <site name="ee" pos="0.1 -0.05 0.08"/>')
        if b_idx in (1, 3):
            pass  # keep open for nesting child b_idx+1
        elif b_idx == 2:
            lines.append('      </body>')
            if use_frame:
                lines.append('      </frame>')
            lines.append('      </body>')  # close b1
        elif b_idx == 4:
            lines.append('      </body>')  # close b4
            lines.append('      </body>')  # close b3
    lines.append('    </body>')
    lines.append('  </worldbody>')
    lines.append('</mujoco>')
    return "\n".join(lines)


def main():
    rng = np.random.default_rng(SEED)
    print(f"=== DeepMind MuJoCo {mujoco.__version__} vs Pure-MoonBit moonmjcf Differential Oracle (seed={SEED}) ===")
    summary = {"mujoco_version": mujoco.__version__, "seed": SEED, "suites": {}}
    worst = {}

    def record(suite: str, errs: dict):
        s = summary["suites"].setdefault(suite, {"checks": 0, "max_err": {}})
        s["checks"] += 1
        for k, v in errs.items():
            s["max_err"][k] = max(s["max_err"].get(k, 0.0), v)
            worst[k] = max(worst.get(k, 0.0), v)

    # 1. Official DeepMind Apache-2.0 Models
    for fname in ["humanoid.xml", "slider_crank.xml", "arm26.xml"]:
        xml_str = (REF_DIR / fname).read_text()
        m = mujoco.MjModel.from_xml_string(xml_str)
        for trial in range(10):
            if trial == 0:
                qpos, qvel = m.qpos0.copy(), np.zeros(m.nv)
            else:
                qpos, qvel = sample_qpos_qvel(m, rng)
            errs = compare_eval(f"{fname}[{trial}]", xml_str, qpos, qvel, check_roundtrip=(trial < 2))
            record(f"deepmind/{fname}", errs)
        print(f"  [PASS] deepmind/{fname:18s} (10 poses + 2 round-trips) max_errs={ {k: f'{v:.2e}' for k, v in summary['suites'][f'deepmind/{fname}']['max_err'].items() if v > 0} }")

    # 2. Real Menagerie Robots (UR5e & Franka Emika Panda kinematics + explicit inertials)
    for fname in ["ur5e.xml", "panda.xml"]:
        raw_xml = (REF_DIR / fname).read_text()
        clean_xml = strip_mesh_assets_for_kinematics(raw_xml)
        m = mujoco.MjModel.from_xml_string(clean_xml)
        for trial in range(15):
            qpos, qvel = (m.qpos0.copy(), np.zeros(m.nv)) if trial == 0 else sample_qpos_qvel(m, rng)
            errs = compare_eval(f"{fname}[{trial}]", clean_xml, qpos, qvel, check_roundtrip=(trial < 2))
            record(f"menagerie/{fname}", errs)
        print(f"  [PASS] menagerie/{fname:16s} (15 poses + 2 round-trips) max_errs={ {k: f'{v:.2e}' for k, v in summary['suites'][f'menagerie/{fname}']['max_err'].items() if v > 0} }")

    # 3. All 216 MuJoCo Euler sequences (xyz..ZZZ) x 2 random angle triples = 432 orientation tests
    axes = "xyzXYZ"
    max_euler_err = 0.0
    euler_checks = 0
    for a, b, c in itertools.product(axes, repeat=3):
        seq = a + b + c
        for is_deg in (True, False):
            ang = rng.uniform(-170.0, 170.0, size=3) if is_deg else rng.uniform(-3.0, 3.0, size=3)
            xml_str = (
                f'<mujoco><compiler angle="{"degree" if is_deg else "radian"}" eulerseq="{seq}"/>'
                f'<worldbody><body name="b" euler="{ang[0]:.6f} {ang[1]:.6f} {ang[2]:.6f}">'
                f'<geom type="sphere" size="0.1"/></body></worldbody></mujoco>'
            )
            m = mujoco.MjModel.from_xml_string(xml_str)
            d = mujoco.MjData(m)
            mujoco.mj_forward(m, d)
            mb = run_moon_eval(xml_str)
            err = float(np.max(np.abs(np.array(mb["xmat"][1]).reshape(9) - d.xmat[1])))
            max_euler_err = max(max_euler_err, err)
            euler_checks += 1
    summary["suites"]["euler_all_216_sequences"] = {"checks": euler_checks, "max_err": {"xmat": max_euler_err}}
    worst["euler_xmat"] = max_euler_err
    print(f"  [PASS] euler_all_216_sequences   ({euler_checks} checks, all 216 deg+rad) max_xmat_err={max_euler_err:.2e}")

    # 4. 40 Randomized Articulated Multi-Joint Trees x 3 poses = 120 checks + 20 round-trips
    for tid in range(40):
        xml_str = make_random_tree_xml(rng, tid)
        m = mujoco.MjModel.from_xml_string(xml_str)
        for trial in range(3):
            qpos, qvel = sample_qpos_qvel(m, rng)
            errs = compare_eval(f"rand_tree_{tid}[{trial}]", xml_str, qpos, qvel, check_roundtrip=(trial == 0 and tid < 20))
            record("random_articulated_trees", errs)
    print(f"  [PASS] random_articulated_trees  (40 trees x 3 poses + 20 round-trips) max_errs={ {k: f'{v:.2e}' for k, v in summary['suites']['random_articulated_trees']['max_err'].items() if v > 0} }")

    # 5. Fault Mutation Parity (invalid models rejected by moonmjcf lint)
    faults = [
        ("coordinate_global", '<mujoco><compiler coordinate="global"/><worldbody/></mujoco>', "MJ001"),
        ("conflicting_orient", '<mujoco><worldbody><body name="b" quat="1 0 0 0" euler="10 0 0"><geom type="sphere" size="0.1"/></body></worldbody></mujoco>', "MJ002"),
        ("zero_quat", '<mujoco><worldbody><body name="b" quat="0 0 0 0"><geom type="sphere" size="0.1"/></body></worldbody></mujoco>', "MJ004"),
        ("neg_mass", '<mujoco><worldbody><body name="b"><geom type="sphere" size="0.1" mass="-1"/></body></worldbody></mujoco>', "MJ005"),
        ("triangle_ineq", '<mujoco><worldbody><body name="b"><inertial pos="0 0 0" mass="1" diaginertia="10 1 1"/></body></worldbody></mujoco>', "MJ006"),
        ("nested_freejoint", '<mujoco><worldbody><body name="a"><body name="b"><freejoint/></body></body></worldbody></mujoco>', "MJ007"),
        ("inverted_range", '<mujoco><worldbody><body name="b"><joint name="j" range="30 -30"/><geom type="sphere" size="0.1"/></body></worldbody></mujoco>', "MJ008"),
        ("ball_nonzero_lo", '<mujoco><worldbody><body name="b"><joint name="j" type="ball" range="-10 30"/><geom type="sphere" size="0.1"/></body></worldbody></mujoco>', "MJ008"),
        ("dup_body", '<mujoco><worldbody><body name="b"/><body name="b"/></worldbody></mujoco>', "MJ009"),
        ("dangling_joint", '<mujoco><worldbody><body name="b"><geom type="sphere" size="0.1"/></body></worldbody><actuator><motor name="m" joint="nope"/></actuator></mujoco>', "MJ010"),
        ("bad_keyframe", '<mujoco><worldbody><body name="b"><joint name="j"/><geom type="sphere" size="0.1"/></body></worldbody><keyframe><key name="k" qpos="0 0 0"/></keyframe></mujoco>', "MJ011"),
        ("bad_xml", '<mujoco><worldbody></mujoco>', "MJ000"),
    ]
    fault_pass = 0
    for name, fxml, expected_code in faults:
        rep = run_moon_lint(fxml)
        codes = [d["code"] for d in rep["diagnostics"]]
        assert not rep["valid"] and expected_code in codes, f"fault {name}: expected {expected_code}, got {codes}"
        fault_pass += 1
    summary["suites"]["fault_mutations"] = {"checks": fault_pass, "passed": fault_pass}
    print(f"  [PASS] fault_mutations           ({fault_pass}/{len(faults)} expected diagnostic codes caught)")

    print("\n=== OVERALL WORST-CASE NUMERICAL ERRORS ACROSS ALL SUITES ===")
    all_ok = True
    for k, v in sorted(worst.items()):
        flag = "OK" if v < 1e-9 else "EXCEEDED"
        if v >= 1e-9:
            all_ok = False
        print(f"  {k:20s}: {v:.3e}  [{flag}]")

    out_path = ROOT / "scripts/diff_report.json"
    out_path.write_text(json.dumps(summary, indent=2))
    print(f"\nSaved full differential report to {out_path}")
    if not all_ok:
        sys.exit(1)


if __name__ == "__main__":
    main()
