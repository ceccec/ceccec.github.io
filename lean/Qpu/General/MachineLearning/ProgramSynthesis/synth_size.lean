import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.size_le_of_mem_upTo
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- A returned program respects the size bound. -/
theorem synth_size {k : Nat} {s : Spec} {e : Expr} (h : synth k s = some e) : size e ≤ k :=
  size_le_of_mem_upTo (List.mem_of_find?_eq_some h)

end Qpu.ProgramSynthesis
