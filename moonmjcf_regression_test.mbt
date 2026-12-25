///|
/// Regression #1: Near-antiparallel `zaxis="1e-9 0 -1"` must trigger the 180-deg +X branch
/// using squared-norm threshold (`sin_sq < 1e-14`), matching MuJoCo 4.2.0's `mju_quatZ2Vec`.
test "regression: near-antiparallel zaxis uses squared-norm threshold matching MuJoCo 4.2.0" {
  let xml =
    #|<mujoco>
    #|  <worldbody>
    #|    <body name="b" zaxis="1e-9 0 -1">
    #|      <geom type="sphere" size="0.1"/>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let m = @moonmjcf.compile(xml)
  let q = m.bodies[1].quat
  // 180-deg rotation about +X: (w=0, x=1, y=0, z=0)
  assert_true(q.approx_eq_rot(@m3.Quat::new(0.0, 1.0, 0.0, 0.0), tol=1.0e-12))
}

///|
/// Regression #2: DeepMind Apache-2.0 `slider_crank.xml` — preserves `cranksite`/`slidersite`/`cranklength`
/// actuator transmissions through canonical serialization and matches MuJoCo 4.2.0 to < 1e-12.
test "regression: DeepMind slider_crank actuator transmission round-trip and exact MuJoCo 4.2.0 dynamics" {
  let xml =
    #|<mujoco model="slider-crank">
    #|  <default>
    #|    <position ctrllimited="true" ctrlrange="-.1 .1" kp="30"/>
    #|    <default class="joint">
    #|      <geom type="cylinder" size=".006" fromto="0 0 0 0 0 .05" rgba=".9 .6 1 1"/>
    #|    </default>
    #|    <default class="slidersite">
    #|      <site type="cylinder" size=".01 .015" rgba="1 0 0 1" />
    #|    </default>
    #|    <default class="cranksite">
    #|      <site size=".012" rgba="0 0 1 1" />
    #|    </default>
    #|  </default>
    #|  <worldbody>
    #|    <geom type="plane" size=".5 .5 .01" pos="0 0 -.05"/>
    #|    <site name="slidersite" class="slidersite" pos="0 -.1 0" zaxis="1 .5 0"/>
    #|    <body>
    #|      <joint damping=".1"/>
    #|      <geom class="joint"/>
    #|      <geom type="capsule" size=".01" fromto="0 0 0 .2 0 0"/>
    #|      <site name="cranksite" class="cranksite" pos=".1 0 0"/>
    #|      <site name="cranksite2" class="cranksite" pos=".2 0 0"/>
    #|      <body pos=".15 0 0">
    #|        <joint damping=".1"/>
    #|        <geom class="joint"/>
    #|        <geom type="capsule" size=".01" fromto="0 -.15 0 0 0 0"/>
    #|        <site name="slidersite2" class="slidersite" pos=".02 -.1 0" zaxis="1 2 0"/>
    #|      </body>
    #|    </body>
    #|    <site name="slidersite3" class="slidersite" pos="0 .1 0" zaxis="1 .2 0"/>
    #|    <body pos="0 .2 0">
    #|      <joint damping=".1"/>
    #|      <geom class="joint"/>
    #|      <geom type="capsule" size=".01" fromto="0 0 0 .15 0 0"/>
    #|      <site name="cranksite3" class="cranksite" pos=".1 0 0" size=".012"/>
    #|    </body>
    #|  </worldbody>
    #|  <actuator>
    #|    <position name="forward" cranksite="cranksite" slidersite="slidersite" cranklength=".08"/>
    #|    <position name="backward" cranksite="cranksite2" slidersite="slidersite2" cranklength=".06"/>
    #|    <position name="broken" cranksite="cranksite3" slidersite="slidersite3" cranklength=".05"/>
    #|  </actuator>
    #|</mujoco>
  let rep = @moonmjcf.validate(xml)
  assert_true(rep.is_valid())
  let m = @moonmjcf.compile(xml)
  assert_true(@m3.approx_eq(m.total_mass(), 0.186610603623234, tol=1.0e-12))
  let d = @moonmjcf.forward_kinematics(m, [0.35, -0.42, 0.28])
  assert_true(
    d.xpos[2].approx_eq(
      @m3.Vec3::new(0.14090590692710683, 0.0514346711183177, 0.0),
      tol=1.0e-12,
    ),
  )
  let mm = @moonmjcf.mass_matrix(m, d)
  assert_true(@m3.approx_eq(mm.get(0, 0), 0.002141868233105878, tol=1.0e-12))
  assert_true(@m3.approx_eq(mm.get(1, 1), 0.0004043566942781555, tol=1.0e-12))
  let bias = @moonmjcf.rnea_bias(m, d, [0.6, -0.5, 0.3])
  assert_true(@m3.approx_eq(bias[0], -0.0001844838474163159, tol=1.0e-12))
  assert_true(@m3.approx_eq(bias[1], -0.0001897548144853535, tol=1.0e-12))
  let canon = @moonmjcf.to_canonical_xml(m)
  assert_true(canon.contains("cranksite=\"cranksite\""))
  assert_true(canon.contains("slidersite=\"slidersite\""))
  assert_true(canon.contains("cranklength=\".08\""))
}

///|
/// Regression #3: DeepMind Apache-2.0 `arm26.xml` — spatial tendon `sidesite` + massless visual geoms
/// (`mass="0"`) + exact MuJoCo 4.2.0 FK, M(q), and Coriolis/gravity RNEA parity to < 1e-12.
test "regression: DeepMind arm26 spatial tendon sidesite and exact MuJoCo 4.2.0 dynamics" {
  let xml =
    #|<mujoco model="2-link 6-muscle arm">
    #|  <default>
    #|    <joint type="hinge" pos="0 0 0" axis="0 0 1" limited="true" range="0 120" damping="0.1"/>
    #|    <muscle ctrllimited="true" ctrlrange="0 1"/>
    #|  </default>
    #|  <worldbody>
    #|    <site name="s0" pos="-0.15 0 0" size="0.02"/>
    #|    <site name="x0" pos="0.106 -0.106 0" size="0.02" group="1"/>
    #|    <body pos="0 0 0">
    #|      <geom name="upper arm" type="capsule" size="0.045" fromto="0 0 0 0.5 0 0"/>
    #|      <joint name="shoulder"/>
    #|      <geom name="shoulder" type="cylinder" pos="0 0 0" size=".1 .05" mass="0" group="1"/>
    #|      <site name="s1" pos="0.15 0.06 0" size="0.02"/>
    #|      <site name="s2" pos="0.15 -0.06 0" size="0.02"/>
    #|      <body pos="0.5 0 0">
    #|        <geom name="forearm" type="capsule" size="0.035" fromto="0 0 0 0.5 0 0"/>
    #|        <joint name="elbow"/>
    #|        <geom name="elbow" type="cylinder" pos="0 0 0" size=".08 .05" mass="0" group="1"/>
    #|        <site name="s7" pos="0.11 0.05 0" size="0.02"/>
    #|      </body>
    #|    </body>
    #|  </worldbody>
    #|  <tendon>
    #|    <spatial name="SE" width="0.01">
    #|      <site site="s0"/>
    #|      <geom geom="shoulder" sidesite="x0"/>
    #|      <site site="s2"/>
    #|    </spatial>
    #|  </tendon>
    #|  <actuator>
    #|    <muscle name="SE" tendon="SE"/>
    #|  </actuator>
    #|</mujoco>
  let m = @moonmjcf.compile(xml)
  assert_true(@m3.approx_eq(m.total_mass(), 5.666385949524790, tol=1.0e-12))
  let d = @moonmjcf.forward_kinematics(m, [0.75, 1.15])
  assert_true(
    d.xpos[2].approx_eq(
      @m3.Vec3::new(0.3658444344369104, 0.3408193800116671, 0.0),
      tol=1.0e-12,
    ),
  )
  let mm = @moonmjcf.mass_matrix(m, d)
  assert_true(@m3.approx_eq(mm.get(0, 0), 1.2433832092253447, tol=1.0e-12))
  assert_true(@m3.approx_eq(mm.get(0, 1), 0.2920803058312688, tol=1.0e-12))
  assert_true(@m3.approx_eq(mm.get(1, 1), 0.1846573059553932, tol=1.0e-12))
  let bias = @moonmjcf.rnea_bias(m, d, [-0.4, 0.8])
  assert_true(@m3.approx_eq(bias[0], 0.0, tol=1.0e-12))
  assert_true(@m3.approx_eq(bias[1], 0.038405818471806054, tol=1.0e-12))
  let canon = @moonmjcf.to_canonical_xml(m)
  assert_true(canon.contains("sidesite=\"x0\""))
}
