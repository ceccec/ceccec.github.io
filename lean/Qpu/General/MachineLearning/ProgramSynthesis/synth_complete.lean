import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.mem_upTo_of_size_le
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB_iff
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.w

namespace Qpu.ProgramSynthesis

/-- Sketch "enumeration_complete" / "correct_program_exists": completeness up to the bound, a
spec with a witness of size `≤ k` is solved by `synth k`. -/
theorem synth_complete {k : Nat} {s : Spec} {w : Expr} (hw : satisfies w s) (hk : size w ≤ k) :
    ∃ e, synth k s = some e := by
  cases h : synth k s with
  | some e => exact ⟨e, rfl⟩
  | none =>
    exfalso
    unfold synth at h
    exact List.find?_eq_none.mp h w (mem_upTo_of_size_le w hk) ((satisfiesB_iff w s).mpr hw)

end Qpu.ProgramSynthesis
