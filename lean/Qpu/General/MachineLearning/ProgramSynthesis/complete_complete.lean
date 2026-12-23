import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Sketch
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.complete
import Qpu.General.MachineLearning.ProgramSynthesis.fill
import Qpu.General.MachineLearning.ProgramSynthesis.mem_upTo_of_size_le
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB_iff
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.w

namespace Qpu.ProgramSynthesis

/-- Sketch completion is complete up to the bound. -/
theorem complete_complete {k : Nat} {sk : Sketch} {s : Spec} {w : Expr}
    (hw : satisfies (fill sk w) s) (hk : size w ≤ k) : ∃ e, complete k sk s = some e := by
  cases h : complete k sk s with
  | some e => exact ⟨e, rfl⟩
  | none =>
    exfalso
    unfold complete at h
    exact List.find?_eq_none.mp h w (mem_upTo_of_size_le w hk) ((satisfiesB_iff _ s).mpr hw)

end Qpu.ProgramSynthesis
