import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies_trace
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MachineLearning.ProgramSynthesis.synth_complete
import Qpu.General.MachineLearning.ProgramSynthesis.synth_size
import Qpu.General.MachineLearning.ProgramSynthesis.trace

namespace Qpu.ProgramSynthesis

/-- Sketch "trace_based_synthesis": a learned spec is always solved by the bounded synthesiser
at the size of its source program, with a result no larger than the source. -/
theorem synth_trace (e : Expr) (inputs : List Nat) :
    ∃ e', synth (size e) (trace e inputs) = some e' ∧ size e' ≤ size e := by
  obtain ⟨e', h⟩ := synth_complete (satisfies_trace e inputs) (Nat.le_refl (size e))
  exact ⟨e', h, synth_size h⟩

end Qpu.ProgramSynthesis
