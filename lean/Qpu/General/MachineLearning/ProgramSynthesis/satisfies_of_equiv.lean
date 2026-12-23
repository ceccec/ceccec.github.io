import Qpu.General.MachineLearning.ProgramSynthesis.Equiv
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies

namespace Qpu.ProgramSynthesis

/-- Sketch "observational_equiv_testable": equivalent programs satisfy the same specs. -/
theorem satisfies_of_equiv {e₁ e₂ : Expr} {s : Spec} (h : Equiv e₁ e₂) :
    satisfies e₁ s ↔ satisfies e₂ s := by
  constructor
  · intro hh ex hex; rw [← h]; exact hh ex hex
  · intro hh ex hex; rw [h]; exact hh ex hex

end Qpu.ProgramSynthesis
