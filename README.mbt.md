# moonmjcf

**Pure-MoonBit MuJoCo MJCF (`.xml`) compiler, static physical/schema linter, forward kinematics, analytic Jacobian, and rigid-body dynamics kernel — differentially verified to machine precision (`10⁻¹⁷ – 10⁻¹³`) against DeepMind MuJoCo 4.2.0.**

- **Live Browser Workbench (100% Client-Side MoonBit JS + Live RK4 Physics Simulation, 0 C++/Backend)**: https://steve-strange.github.io/moonmjcf/
- **Zero external dependencies** in core library (`moonbitlang/core` only, using `@math/correctly_rounded` for 0-ULP bit-identical trig across `wasm`, `wasm-gc`, `js`, and `native`)
- **Zero C/C++ MuJoCo runtime required** (standalone compiled native CLI is `863 KB`; compiles cleanly to WebAssembly for browser/edge inspection)
- **License**: Apache-2.0 (see [LICENSE](LICENSE) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md))
- **Repository**: https://github.com/Steve-Strange/moonmjcf

---

## Why `moonmjcf`?

Robotics, embodied AI, and reinforcement learning pipelines rely heavily on **MuJoCo MJCF (`.xml`)** to define articulated robots, sensors, actuators, and physical inertias. Yet inspecting, linting, or running kinematics/dynamics on MJCF files previously required installing the full C++ MuJoCo runtime or Python stack.

`moonmjcf` fills this ecosystem gap in MoonBit with a **pure-MoonBit, multi-target (`wasm` / `wasm-gc` / `js` / `native`) MJCF engine**:

1. **Zero-Dependency CI Preflight Linter (`examples/ci_linter`)**: Catch broken inertia tensors (triangle inequality $I_a + I_b < I_c$), inverted joint limits, dangling joint/site/geom/tendon/class/material references, `coordinate="global"`, nested `<freejoint/>`, and mismatched keyframes with exact `file:line:col` spans before launching GPU training.
2. **Browser / Edge Kinematics & Dynamics Kernel (`examples/edge_kinematics`)**: Evaluate multi-joint forward kinematics (`xpos`, `xquat`, `xmat`, `xipos`, `subtree_com`, `geom_xpos`, `site_xpos`), world-frame 6×nv geometric Jacobians (`jacp`, `jacr`), generalized mass matrix $M(q)$, and RNEA gravity/Coriolis bias forces (`qfrc_bias`) directly in WebAssembly or native binaries.
3. **Modular `<include>` Scene Compiler & Canonicalizer (`examples/scene_compiler`)**: Expand virtual-filesystem `<include>` graphs (with cycle detection), resolve multi-level `<default class>` + `<body childclass>` cascades and `<frame>` transforms, compute analytical composite primitive inertias, and emit deterministic canonical MJCF XML guaranteed to reload cleanly in DeepMind `mujoco.MjModel.from_xml_string()`.

*Ecosystem positioning*: Unlike `gmlewis/urdf` (which focuses on URDF modeling with a one-way legacy URDF→MJCF exporter), `moonmjcf` natively parses, compiles, validates, simulates kinematics/dynamics, and round-trips **MuJoCo MJCF 4.x** specifications (multi-joint bodies, `<default>`/`childclass`, `<frame>`, `<freejoint/>`, `<ball>`, `fromto`, 216 Euler sequences, composite Steiner inertia, slider-crank actuators, spatial tendons).

---

## Quick Start

### 1. Run from Source (`moonc >= 1.0.0-rc3`)

```bash
git clone https://github.com/Steve-Strange/moonmjcf.git
cd moonmjcf

# Check with warnings denied and run tests across wasm, wasm-gc, js, and native
moon check --deny-warn
moon test --target all

# Run the built-in end-to-end CLI demo
moon run cmd/main

# Run all 3 standalone reusable scenario examples
moon run examples/ci_linter
moon run examples/edge_kinematics
moon run examples/scene_compiler
```

### 2. Use as a Library (`Steve-Strange/moonmjcf`)

```moonbit nocheck
let xml =
  #|<mujoco model="arm">
  #|  <compiler angle="degree" autolimits="true"/>
  #|  <worldbody>
  #|    <body name="link1" pos="0 0 0.5">
  #|      <joint name="j1" type="hinge" axis="0 1 0" range="-90 90" armature="0.02"/>
  #|      <geom type="capsule" fromto="0 0 0 0.4 0 0" size="0.04"/>
  #|      <site name="tip" pos="0.4 0 0"/>
  #|    </body>
  #|  </worldbody>
  #|</mujoco>

let report = @moonmjcf.validate(xml, file="arm.xml")
assert_true(report.is_valid())

let m = @moonmjcf.compile(xml, file="arm.xml")
let data = @moonmjcf.forward_kinematics(m, [0.5])
let jac = @moonmjcf.jac_site(m, data, 0)
let mass_mat = @moonmjcf.mass_matrix(m, data)
let bias = @moonmjcf.rnea_bias(m, data, [0.2])
let canonical_xml = @moonmjcf.to_canonical_xml(m)
```

---

## Architecture

```text
MJCF XML (+ VFS <include> map)
   │
   ▼
xml/         Zero-dep XML parser with SourceSpan(file, line, col), leading-dot floats (.07, -.06), writer
   │
   ▼
ast/         Raw MJCF AST, recursive <include> expansion with cycle detection, nested <default> trees
   │
   ▼
compiler/    <default>/childclass cascading, <frame> flattening, <compiler> unit/orientation normalization,
             <freejoint/> default bypass, composite primitive inertia -> immutable MjModel IR (model/)
   ├──► math3d/     @math/correctly_rounded Vec3/Mat3/Quat/SE(3), 5 orientation modes, fromto, Jacobi 3x3
   ├──► inertia/    Analytical sphere/capsule/cylinder/box/ellipsoid volumes, Steiner PAT, triangle inequality
   ├──► validate/   Static schema, cross-reference & physical invariant linter (MJ000–MJ013 with line:col)
   ├──► kinematics/ 4-joint FK (Free/Ball/Hinge/Slide), subtree_com, world 6xnv Jacobians, integrate_pos
   ├──► dynamics/   Mass matrix M(q), 6D RNEA (qfrc_bias), Cholesky forward dynamics (qacc), SO(3) RK4/Euler steppers
   ├──► mesh/       Pure-MoonBit ASCII/Binary .stl & .obj parser + exact signed-tetrahedron mesh inertia
   ├──► web/        Browser ESM JS bridge (`#export_name` live inspector, linter, and RK4 physics stepper)
   └──► serialize/  Idempotent canonical MJCF XML emitter + structured JSON model/FK exporter
```

---

## Independent Differential Verification vs DeepMind MuJoCo 4.2.0

All numerical claims are verified independently against official **DeepMind `mujoco 4.2.0`** via [`scripts/diff_verify_mujoco.py`](scripts/diff_verify_mujoco.py) (fixed seed `20261225`, full JSON output saved in [`scripts/diff_report.json`](scripts/diff_report.json)).

| Verification Suite | Checks | Worst `xpos` | Worst `xmat` | Worst `jac` | Worst `M(q)` | Worst `qfrc_bias` | Worst `qacc_smooth` | Round-Trip → MuJoCo 4.2.0 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **DeepMind `humanoid.xml`** (28 qpos / 27 DOF, 4-level `<default>`, 3-joint bodies) | 10 poses + 2 RT | `8.88e-16` | `4.44e-16` | `6.11e-16` | `2.31e-14` | `1.14e-13` | `2.09e-12` | `PASS` (`1.14e-13`) |
| **DeepMind `slider_crank.xml`** (`cranksite`/`slidersite` actuators) | 10 poses + 2 RT | `0.00e+00` | `5.62e-16` | `0.00e+00` | `2.60e-18` | `6.51e-19` | — *(crank)* | `PASS` (`2.17e-18`) |
| **DeepMind `arm26.xml`** (spatial tendons + `sidesite` + `mass="0"`) | 10 poses + 2 RT | `0.00e+00` | `0.00e+00` | `0.00e+00` | `4.44e-16` | `0.00e+00` | — *(muscle)* | `PASS` (`4.44e-16`) |
| **Menagerie `ur5e.xml`** (6-DOF arm + affine PD servos) | 15 poses + 2 RT | `4.44e-16` | `6.66e-16` | `8.88e-16` | `5.77e-15` | `5.68e-14` | `1.45e-12` | `PASS` (`7.82e-14`) |
| **Menagerie `panda.xml`** (7-DOF arm + affine PD servos + fixed-tendon fingers) | 15 poses + 2 RT | `2.22e-16` | `9.99e-16` | `1.78e-15` | `2.66e-15` | `7.11e-15` | `3.40e-12` | `PASS` (`8.88e-15`) |
| **All 216 MuJoCo Euler sequences** (`xyz`..`ZZZ` × deg & rad) | 432 checks | — | `8.88e-16` | — | — | — | — | — |
| **40 Randomized Articulated Multi-Joint Trees** (`free`/`ball`/`hinge`/`slide`/`<frame>`/5 primitives) | 120 poses + 20 RT | `4.44e-16` | `1.11e-15` | `1.11e-15` | `2.31e-14` | `1.71e-13` | `2.02e-12` | `PASS` (`7.11e-14`) |
| **Invalid-Model Fault Mutations** (`MJ000`–`MJ011`) | 12 / 12 | — | — | — | — | — | — | `12 / 12 caught` |

Additional built-in `moon test --target all` verifications:
- **Watertight Mesh Inertia (`mesh/`)**: ASCII `.stl`, binary IEEE-754 `.stl`, and Wavefront `.obj` exact signed-tetrahedron inertia matching DeepMind `mujoco 4.2.0` (`mass`, `com`, `principal_inertia`).
- **RK4 Energy Conservation (`dynamics/`)**: 200-step (1.0 s) undamped chaotic double pendulum conserves mechanical energy `KE + PE` to `< 1e-6`.

### Real Counterexamples Discovered & Fixed via Differential Testing
1. **Near-antiparallel `zaxis="1e-9 0 -1"`**: MuJoCo 4.2.0 checks the **squared norm** (`sin_sq < 1e-14`) rather than norm (`sin_a < 1e-14`) before selecting the 180° `+X` branch. Fixed in `math3d` and locked in `moonmjcf_regression_test.mbt`.
2. **`slider_crank.xml` bidirectional round-trip failure**: Initial canonical serializer dropped `cranksite`/`slidersite`/`cranklength` actuator transmissions, causing DeepMind `mujoco.MjModel.from_xml_string()` to reject the re-exported XML. Fixed in `model/`, `compiler/`, `validate/`, and `serialize/` alongside spatial tendon `sidesite` preservation (`arm26.xml`).
3. **`fromto` orientation sign**: MuJoCo 4.2.0 orients `+Z` along `p1 - p2` (from `to` to `from`), verified on `humanoid.xml` `shin` and `foot1`/`foot2` capsules.

---

## Supported Scope & Honest Limitations

- **Supported**: `<mujoco>`, `<compiler>` (`angle`, `eulerseq`, `autolimits`, `inertiafromgeom`, `inertiagrouprange`, `boundmass`, `boundinertia`, `balanceinertia`), `<option>`, multi-level `<default>` & `childclass`, `<frame>`, `<include>` (via VFS map), `<worldbody>`, `<body>`, `<inertial>` (`diaginertia` & `fullinertia`), `<joint>` (`free`, `ball`, `hinge`, `slide`), `<freejoint/>`, `<geom>` (`plane`, `sphere`, `capsule`, `cylinder`, `box`, `ellipsoid`, `fromto`), `<site>`, `<actuator>`, `<tendon>`, `<sensor>`, `<equality>`, `<keyframe>`, FK, analytic Jacobians, $M(q)$, RNEA inverse dynamics / `qfrc_bias`, and canonical XML/JSON export.
- **Explicitly Out of Scope (v0.1.0)**:
  - Contact detection (GJK/EPA), constraint LCP/PGS solvers, and Hill-type nonlinear `<muscle>` / `<cranksite>` actuator force curves (standalone `.stl`/`.obj` mesh inertia integration is provided via `@moonmjcf.parse_stl_ascii` / `parse_stl_binary` / `parse_obj` + `compute_mesh_inertia`, while XML `<geom type="mesh">` without explicit `<inertial>` does not perform host filesystem reads to stay 100% WebAssembly/sandbox pure).
  - Legacy `coordinate="global"` (removed in modern MuJoCo 4.x; explicitly rejected by `moonmjcf` with `[MJ001]` migration guidance).
  - `<replicate>` procedural macro expansion and `<flexcomp>` soft-body meshes.
