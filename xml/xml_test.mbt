///|
test "parse basic MJCF XML with comments, entities, and spans" {
  let src =
    #|<?xml version="1.0" encoding="utf-8"?>
    #|<!-- sample comment -->
    #|<mujoco model="test &amp; demo">
    #|  <worldbody>
    #|    <body name="link1" pos=".1 -.2 +3.">
    #|      <freejoint/>
    #|      <geom type="capsule" fromto="0 0 0 0 0 -.3" size=".049"/>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let root = @xml.parse_document(src, file="sample.xml")
  assert_eq(root.tag, "mujoco")
  assert_eq(root.get_attr("model"), Some("test & demo"))
  assert_eq(root.span.line, 3)
  assert_eq(root.span.col, 1)
  let wb = root.children_by_tag("worldbody")[0]
  let body = wb.children_by_tag("body")[0]
  assert_eq(body.span.line, 5)
  assert_eq(body.get_attr("name"), Some("link1"))
  let pos = @xml.parse_doubles(body.get_attr("pos").unwrap())
  assert_eq(pos, [0.1, -0.2, 3.0])
  let geom = body.children_by_tag("geom")[0]
  let ft = @xml.parse_doubles(geom.get_attr("fromto").unwrap())
  assert_eq(ft, [0.0, 0.0, 0.0, 0.0, 0.0, -0.3])
}

///|
test "XML round-trip serialization preserves structure" {
  let src =
    #|<mujoco model="rt">
    #|  <worldbody>
    #|    <body name="b1" pos="1 2 3">
    #|      <geom type="sphere" size="0.1"/>
    #|    </body>
    #|  </worldbody>
    #|</mujoco>
  let doc1 = @xml.parse_document(src)
  let out = @xml.serialize_document(doc1)
  let doc2 = @xml.parse_document(out)
  assert_eq(doc2.tag, "mujoco")
  assert_eq(doc2.get_attr("model"), Some("rt"))
  assert_eq(
    doc2.children_by_tag("worldbody")[0].children_by_tag("body")[0].get_attr(
      "pos",
    ),
    Some("1 2 3"),
  )
}

///|
test "XML rejects malformed tags and duplicate attributes with spans" {
  let bad_close : Result[@xml.XmlElement, @xml.XmlError] = Ok(
    @xml.parse_document("<mujoco><worldbody></mujoco>"),
  ) catch {
    e => Err(e)
  }
  assert_true(bad_close is Err(_))
  let dup_attr : Result[@xml.XmlElement, @xml.XmlError] = Ok(
    @xml.parse_document("<mujoco model=\"a\" model=\"b\"/>"),
  ) catch {
    e => Err(e)
  }
  assert_true(dup_attr is Err(_))
}
