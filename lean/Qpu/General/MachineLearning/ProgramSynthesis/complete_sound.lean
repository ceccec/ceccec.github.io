import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Sketch
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.complete
import Qpu.General.MachineLearning.ProgramSynthesis.fill
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB_iff
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- Sketch "sketch_has_completion" (soundness of completion). -/
theorem complete_sound {k : Nat} {sk : Sketch} {s : Spec} {e : Expr}
    (h : complete k sk s = some e) : satisfies (fill sk e) s := by
  have h' : (upTo k).find? (fun e => satisfiesB (fill sk e) s) = some e := h
  have hp := List.find?_some h'
  exact (satisfiesB_iff _ _).mp hp

end Qpu.ProgramSynthesis
