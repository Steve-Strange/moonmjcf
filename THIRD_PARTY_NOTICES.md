# Third-Party Notices

`Steve-Strange/moonmjcf` is original pure-MoonBit software released under the Apache License, Version 2.0 (see [LICENSE](LICENSE)).

## Reference Specification & Differential Test Fixtures

1. **MuJoCo XML Reference & Official Example Models** (`humanoid.xml`, `car.xml`, `slider_crank.xml`, `arm26.xml`)
   - Upstream: https://github.com/google-deepmind/mujoco
   - Copyright: Copyright 2021 DeepMind Technologies Limited
   - License: Apache License, Version 2.0
   - Usage: Embedded or loaded strictly as unmodified/documented reference test fixtures for independent differential verification against the official `mujoco` Python/C++ engine.

2. **MuJoCo Menagerie** (reference kinematics validation schemas)
   - Upstream: https://github.com/google-deepmind/mujoco_menagerie
   - License: Apache License, Version 2.0 (repository framework; individual robot assets follow their respective licenses noted in upstream subdirectories)
   - Usage: Referenced in documentation and differential test methodology.

No C/C++ source code from MuJoCo is copied or linked into `moonmjcf`; all parsing, compilation, inertia, kinematics, Jacobian, and rigid-body dynamics algorithms are cleanly implemented from mathematical first principles in MoonBit.
