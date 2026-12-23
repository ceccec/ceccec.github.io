import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.eval_mono
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MachineLearning.ProgramSynthesis.synth
import Qpu.General.MachineLearning.ProgramSynthesis.synth_size
import Qpu.General.MachineLearning.ProgramSynthesis.synth_sound
import Qpu.General.MlDsa.k

namespace Qpu.ProgramSynthesis

/-- Sketch "generated_code_type_safe": whatever the synthesiser returns is a total, monotone
program satisfying the spec and the size bound. -/
theorem synth_typed {k : Nat} {s : Spec} {e : Expr} (h : synth k s = some e) :
    satisfies e s ∧ size e ≤ k ∧ ∀ x y, x ≤ y → eval e x ≤ eval e y :=
  ⟨synth_sound h, synth_size h, fun _ _ hxy => eval_mono e hxy⟩

end Qpu.ProgramSynthesis
