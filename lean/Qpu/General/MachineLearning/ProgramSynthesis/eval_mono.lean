import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.Octave.c
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis

/-- Sketch "lambda_turing_complete", replaced by the honest limitation: every program of this
language is monotone in its input, so the language is far from Turing complete. -/
theorem eval_mono (e : Expr) {x y : Nat} (h : x ≤ y) : eval e x ≤ eval e y := by
  induction e with
  | lit c => exact Nat.le_refl c
  | var => exact h
  | add a b iha ihb => exact Nat.add_le_add iha ihb
  | mul a b iha ihb => exact Nat.mul_le_mul iha ihb

end Qpu.ProgramSynthesis
