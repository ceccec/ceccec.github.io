import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Pos
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.replace
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis

/-- Congruence: a patch agreeing with the old subterm on `x` leaves the whole program's value
at `x` unchanged. -/
theorem eval_replace : ∀ (e : Expr) (p : Pos) {old new : Expr}, get? e p = some old →
    ∀ {x : Nat}, eval new x = eval old x → eval (replace e p new) x = eval e x
  | _, .here, _, _, hget, _, hagree => by
    simp only [get?, Option.some.injEq] at hget
    subst hget
    simp only [replace]
    exact hagree
  | add a b, .left p, _, new, hget, x, hagree => by
    simp only [replace, eval]
    rw [eval_replace a p hget hagree]
  | add a b, .right p, _, new, hget, x, hagree => by
    simp only [replace, eval]
    rw [eval_replace b p hget hagree]
  | mul a b, .left p, _, new, hget, x, hagree => by
    simp only [replace, eval]
    rw [eval_replace a p hget hagree]
  | mul a b, .right p, _, new, hget, x, hagree => by
    simp only [replace, eval]
    rw [eval_replace b p hget hagree]
  | lit _, .left _, _, _, hget, _, _ => by simp [get?] at hget
  | lit _, .right _, _, _, hget, _, _ => by simp [get?] at hget
  | var, .left _, _, _, hget, _, _ => by simp [get?] at hget
  | var, .right _, _, _, hget, _, _ => by simp [get?] at hget

end Qpu.ProgramSynthesis
