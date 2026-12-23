import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.do_parents_ne
import Qpu.General.MachineLearning.CausalInference.parents_lt
import Qpu.General.MachineLearning.CausalInference.value_eq_valueF

namespace Qpu.CausalInference

theorem do_valueF_consistent {m : Scm} (h : m.ordered = true) (u : Nat → Nat) (x : Nat) :
    ∀ (f v : Nat), v < f → (m.doOp x (m.value u x)).valueF u f v = m.valueF u f v := by
  intro f
  induction f with
  | zero => intro v hv; exact absurd hv (Nat.not_lt_zero v)
  | succ f ih =>
    intro v hv
    by_cases hvx : v = x
    · subst hvx
      show (if v = v then m.value u v else _) = _
      rw [if_pos rfl]
      exact value_eq_valueF h u hv
    · simp only [Scm.valueF]
      rw [do_parents_ne m hvx]
      simp only [Scm.doOp, if_neg hvx]
      congr 1
      apply List.map_congr_left
      intro p hp
      exact ih p (Nat.lt_of_lt_of_le (parents_lt h hp) (Nat.le_of_lt_succ hv))

end Qpu.CausalInference
