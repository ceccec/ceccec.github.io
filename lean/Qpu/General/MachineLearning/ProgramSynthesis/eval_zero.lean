import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.lower
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis

/-- Sketch "type_inference_sound" (exactness): the inferred bound is the value at input `0`. -/
theorem eval_zero (e : Expr) : eval e 0 = lower e := by
  induction e with
  | lit c => rfl
  | var => rfl
  | add a b iha ihb => simp [eval, lower, iha, ihb]
  | mul a b iha ihb => simp [eval, lower, iha, ihb]

end Qpu.ProgramSynthesis
