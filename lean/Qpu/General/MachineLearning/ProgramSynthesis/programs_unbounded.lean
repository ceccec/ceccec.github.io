import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- Sketch "modular_synthesis": the program space is unbounded in size. -/
theorem programs_unbounded (k : Nat) : ∃ e : Expr, k < size e :=
  ⟨lit k, Nat.lt_succ_self k⟩

end Qpu.ProgramSynthesis
