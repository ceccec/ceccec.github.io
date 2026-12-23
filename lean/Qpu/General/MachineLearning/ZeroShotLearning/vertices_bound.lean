import Qpu.General.Lattice.n
import Qpu.General.Lattice.vertices
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.Distinct
import Qpu.General.MachineLearning.ZeroShotLearning.Uniform
import Qpu.General.MachineLearning.ZeroShotLearning.distinct_le_mint

namespace Qpu.ZeroShot

/-- On the lattice: `n` binary attributes distinguish at most `vertices = mint n` classes. -/
theorem vertices_bound {cs : List Class} (hu : Uniform n cs) (hd : Distinct cs) :
    cs.length ≤ vertices :=
  distinct_le_mint hu hd

end Qpu.ZeroShot
