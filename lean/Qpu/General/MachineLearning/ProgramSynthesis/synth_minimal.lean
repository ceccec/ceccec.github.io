import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.mem_upTo_of_size_le
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB_iff
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MachineLearning.ProgramSynthesis.synth_size
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.w

namespace Qpu.ProgramSynthesis

/-- Sketch "minimal_program_exists" / "flipping_synthesis": the size-ordered search returns a
program no larger than any program satisfying the spec. -/
theorem synth_minimal {s : Spec} : ∀ {k : Nat} {e : Expr}, synth k s = some e →
    ∀ w, satisfies w s → size e ≤ size w
  | 0, _, h, _, _ => by simp [synth, upTo] at h
  | k + 1, e, h, w, hw => by
    rcases Nat.lt_or_ge k (size w) with hlt | hge
    · exact Nat.le_trans (synth_size h) hlt
    · have hwmem := mem_upTo_of_size_le w hge
      simp only [synth, upTo, List.find?_append] at h
      cases h' : (upTo k).find? (fun e => satisfiesB e s) with
      | none =>
        exfalso
        exact List.find?_eq_none.mp h' w hwmem ((satisfiesB_iff w s).mpr hw)
      | some e' =>
        rw [h'] at h
        simp at h
        subst h
        exact synth_minimal (show synth k s = some e' from h') w hw

end Qpu.ProgramSynthesis
