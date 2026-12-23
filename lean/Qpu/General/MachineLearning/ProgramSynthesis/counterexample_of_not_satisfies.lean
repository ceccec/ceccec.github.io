import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies

namespace Qpu.ProgramSynthesis

/-- Sketch "cegis_refinement" (first half): a candidate that fails the spec admits a
counterexample inside the spec. -/
theorem counterexample_of_not_satisfies {e : Expr} {s : Spec} (h : ¬ satisfies e s) :
    ∃ ex ∈ s, eval e ex.1 ≠ ex.2 := by
  apply Classical.byContradiction
  intro hne
  apply h
  intro ex hex
  apply Classical.byContradiction
  intro hneq
  exact hne ⟨ex, hex, hneq⟩

end Qpu.ProgramSynthesis
