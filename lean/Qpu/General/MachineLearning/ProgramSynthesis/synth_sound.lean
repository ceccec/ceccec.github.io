import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB_iff
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- Sketch "functional_correctness_proof" / "generated_code_type_safe": soundness, a returned
program satisfies the specification. -/
theorem synth_sound {k : Nat} {s : Spec} {e : Expr} (h : synth k s = some e) : satisfies e s := by
  have h' : (upTo k).find? (fun e => satisfiesB e s) = some e := h
  have hp := List.find?_some h'
  exact (satisfiesB_iff e s).mp hp

end Qpu.ProgramSynthesis
