import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Pos
import Qpu.General.MachineLearning.ProgramSynthesis.replace
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MlDsa.omega
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis

/-- Sketch "sketch_has_completion" (size accounting of a patch): size is conserved up to the
exchanged subterms. -/
theorem size_replace : ∀ (e : Expr) (p : Pos) {old new : Expr}, get? e p = some old →
    size (replace e p new) + size old = size e + size new
  | _, .here, _, _, hget => by
    simp only [get?, Option.some.injEq] at hget
    subst hget
    simp only [replace]
    exact Nat.add_comm _ _
  | add a b, .left p, _, new, hget => by
    simp only [replace, size]
    have := size_replace a p (new := new) hget
    omega
  | add a b, .right p, _, new, hget => by
    simp only [replace, size]
    have := size_replace b p (new := new) hget
    omega
  | mul a b, .left p, _, new, hget => by
    simp only [replace, size]
    have := size_replace a p (new := new) hget
    omega
  | mul a b, .right p, _, new, hget => by
    simp only [replace, size]
    have := size_replace b p (new := new) hget
    omega
  | lit _, .left _, _, _, hget => by simp [get?] at hget
  | lit _, .right _, _, _, hget => by simp [get?] at hget
  | var, .left _, _, _, hget => by simp [get?] at hget
  | var, .right _, _, _, hget => by simp [get?] at hget

end Qpu.ProgramSynthesis
