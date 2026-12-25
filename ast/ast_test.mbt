///|
test "parse_raw extracts nested defaults, worldbody, and sections" {
  let src =
    #|<mujoco model="demo">
    #|  <compiler angle="radian" autolimits="true"/>
    #|  <default>
    #|    <joint damping="0.5"/>
    #|    <default class="arm">
    #|      <geom type="capsule" size="0.04"/>
    #|      <default class="wrist">
    #|        <geom size="0.02"/>
    #|      </default>
    #|    </default>
    #|  </default>
    #|  <worldbody>
    #|    <body name="base" childclass="arm">
    #|      <joint name="j1"/>
    #|      <geom name="g1" fromto="0 0 0 0 0 0.4"/>
    #|    </body>
    #|  </worldbody>
    #|  <actuator>
    #|    <motor name="m1" joint="j1"/>
    #|  </actuator>
    #|</mujoco>
  let raw = @ast.parse_raw(src)
  assert_eq(raw.model_name, "demo")
  assert_eq(raw.defaults.length(), 1)
  assert_eq(raw.defaults[0].class_name, "main")
  assert_eq(raw.defaults[0].children[0].class_name, "arm")
  assert_eq(raw.defaults[0].children[0].children[0].class_name, "wrist")
  assert_eq(raw.actuators.length(), 1)
  assert_true(raw.worldbody is Some(_))
}

///|
test "parse_raw resolves <include> from VFS and rejects cyclic includes" {
  let main_xml =
    #|<mujoco model="inc_test">
    #|  <worldbody>
    #|    <include file="arm.xml"/>
    #|  </worldbody>
    #|</mujoco>
  let arm_xml =
    #|<mujocoinclude>
    #|  <body name="link1" pos="0 0 1">
    #|    <geom type="sphere" size="0.1"/>
    #|  </body>
    #|</mujocoinclude>
  let vfs : Map[String, String] = { "arm.xml": arm_xml }
  let raw = @ast.parse_raw(main_xml, file="main.xml", includes=vfs)
  let wb = raw.worldbody.unwrap()
  assert_eq(wb.children.length(), 1)
  assert_eq(wb.children[0].get("name"), Some("link1"))
  assert_eq(wb.children[0].span.file, "arm.xml")
  // Cycle detection
  let cyc_vfs : Map[String, String] = {
    "a.xml": "<mujocoinclude><include file=\"b.xml\"/></mujocoinclude>",
    "b.xml": "<mujocoinclude><include file=\"a.xml\"/></mujocoinclude>",
  }
  let cyc_res : Result[@ast.RawMjcf, @ast.AstError] = Ok(
    @ast.parse_raw(
      "<mujoco><worldbody><include file=\"a.xml\"/></worldbody></mujoco>",
      includes=cyc_vfs,
    ),
  ) catch {
    e => Err(e)
  }
  assert_true(cyc_res is Err(@ast.IncludeCycle(_, _)))
}
