import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.propagate
import Qpu.General.MachineLearning.ProgramSynthesis.satisfiesB_iff
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MachineLearning.ProgramSynthesis.upTo
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- Propagation empties the bounded domain exactly when the synthesiser fails. -/
theorem propagate_nil_iff (k : Nat) (s : Spec) : propagate s (upTo k) = [] ↔ synth k s = none := by
  rw [List.eq_nil_iff_forall_not_mem]
  unfold synth
  rw [List.find?_eq_none]
  constructor
  · intro h e he hb
    exact h e (mem_propagate.mpr ⟨he, (satisfiesB_iff e s).mp hb⟩)
  · intro h e he
    have := mem_propagate.mp he
    exact h e this.1 ((satisfiesB_iff e s).mpr this.2)

end Qpu.ProgramSynthesis
