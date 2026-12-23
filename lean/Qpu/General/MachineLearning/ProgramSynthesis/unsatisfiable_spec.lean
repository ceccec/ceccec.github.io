import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiable_monotone
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies

namespace Qpu.ProgramSynthesis

/-- Labelled counterexample: no program maps `0 ↦ 1` and `1 ↦ 0`. -/
theorem unsatisfiable_spec (e : Expr) : ¬ satisfies e [(0, 1), (1, 0)] := fun h =>
  absurd (satisfiable_monotone h (x := 0) (y := 1) (x' := 1) (y' := 0) (by simp) (by simp)
    (Nat.zero_le 1)) (by decide)

end Qpu.ProgramSynthesis
