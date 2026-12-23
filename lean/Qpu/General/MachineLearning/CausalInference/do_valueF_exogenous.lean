import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.do_parents_ne
import Qpu.General.Octave.c
import Qpu.General.Sha3.w

namespace Qpu.CausalInference

theorem do_valueF_exogenous (m : Scm) (u : Nat → Nat) {x : Nat}
    (hx : m.exogenous x) (c : Nat) :
    ∀ (f v : Nat), (m.doOp x c).valueF u f v = m.valueF (fun w => if w = x then c else u w) f v := by
  intro f
  induction f with
  | zero => intro v; rfl
  | succ f ih =>
    intro v
    by_cases hvx : v = x
    · subst hvx
      show (if v = v then c else _) = m.mech v ((m.parents v).map _) (if v = v then c else u v)
      rw [if_pos rfl, if_pos rfl, hx.1]
      exact (hx.2 c).symm
    · simp only [Scm.valueF]
      rw [do_parents_ne m hvx]
      simp only [Scm.doOp, if_neg hvx]
      congr 1
      exact List.map_congr_left (fun p _ => ih p)

end Qpu.CausalInference
