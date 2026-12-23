import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.Distinct
import Qpu.General.MachineLearning.ZeroShotLearning.Uniform
import Qpu.General.MachineLearning.ZeroShotLearning.distinct_le_mint
import Qpu.General.Mint.mint

namespace Qpu.ZeroShot

/-- Honest replacement of the sketch's `dim_sufficiency` (`embedding_dim ≥ log num_distinctions`):
with fewer than `cs.length` codes available, two classes share an attribute vector. -/
theorem dim_insufficient {dim : Nat} {cs : List Class} (hu : Uniform dim cs)
    (h : mint dim < cs.length) : ¬ Distinct cs :=
  fun hd => Nat.lt_irrefl _ (Nat.lt_of_lt_of_le h (distinct_le_mint hu hd))

end Qpu.ZeroShot
