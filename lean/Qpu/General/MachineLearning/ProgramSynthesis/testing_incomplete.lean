import Qpu.General.MachineLearning.ProgramSynthesis.Equiv
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.Sha2

namespace Qpu.ProgramSynthesis

/-- Labelled worked example: testing is sound but not complete, `x * x` and `x + x` agree on the
tests `0 ↦ 0`, `2 ↦ 4` yet differ at `1`. -/
theorem testing_incomplete :
    satisfies (mul var var) [(0, 0), (2, 4)] ∧ satisfies (add var var) [(0, 0), (2, 4)] ∧
      ¬ Equiv (mul var var) (add var var) :=
  ⟨by decide, by decide, fun h => absurd (h 1) (by decide)⟩

end Qpu.ProgramSynthesis
