///|
/// Scenario 3: Modular `<include>` Virtual-Filesystem Scene Composer & Canonical MJCF Emitter.
/// Run with: `moon run examples/scene_compiler`
fn main {
  let scene_xml =
    #|<mujoco model="workcell_scene">
    #|  <compiler angle="degree" autolimits="true"/>
    #|  <default>
    #|    <default class="part">
    #|      <geom type="box" density="800"/>
    #|    </default>
    #|  </default>
    #|  <worldbody>
    #|    <geom name="table" type="plane" size="2 2 0.01"/>
    #|    <frame pos="0.5 0 0.8" euler="0 0 90">
    #|      <include file="gripper.xml"/>
    #|    </frame>
    #|  </worldbody>
    #|</mujoco>
  let vfs : Map[String, String] = Map([
    (
      "gripper.xml", "<mujocoinclude><body name=\"palm\" childclass=\"part\"><geom name=\"palm_box\" size=\"0.05 0.03 0.02\"/><body name=\"finger_l\" pos=\"0 0.04 0.03\"><joint name=\"finger_slide\" type=\"slide\" axis=\"0 1 0\" range=\"0 0.04\"/><geom size=\"0.01 0.008 0.03\"/></body></body></mujocoinclude>",
    ),
  ])
  let m = @mjcf.compile(scene_xml, file="workcell.xml", includes=vfs) catch {
    _ => {
      println("scene compile error")
      return
    }
  }
  println(
    "Compiled modular workcell with " +
    m.bodies.length().to_string() +
    " bodies, nq=" +
    m.nq.to_string(),
  )
  println("--- Canonical MuJoCo-Ready MJCF XML ---")
  println(@mjcf.to_canonical_xml(m))
}
