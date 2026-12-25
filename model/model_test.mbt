///|
test "JointType nq and nv dimensions match MuJoCo spec" {
  assert_eq(@model.Free.nq(), 7)
  assert_eq(@model.Free.nv(), 6)
  assert_eq(@model.Ball.nq(), 4)
  assert_eq(@model.Ball.nv(), 3)
  assert_eq(@model.Hinge.nq(), 1)
  assert_eq(@model.Hinge.nv(), 1)
  assert_eq(@model.Slide.nq(), 1)
  assert_eq(@model.Slide.nv(), 1)
}
