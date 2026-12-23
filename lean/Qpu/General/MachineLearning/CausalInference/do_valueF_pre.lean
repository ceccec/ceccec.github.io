import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.General.MachineLearning.CausalInference.do_parents_ne
import Qpu.General.MachineLearning.CausalInference.parents_lt
import Qpu.General.Octave.c

namespace Qpu.CausalInference

theorem do_valueF_pre {m : Scm} (h : m.ordered = true) (u : Nat → Nat) (x c : Nat) :
    ∀ (f v : Nat), v < x → (m.doOp x c).valueF u f v = m.valueF u f v := by
  intro f
  induction f with
  | zero => intros; rfl
  | succ f ih =>
    intro v hv
    have hvx : v ≠ x := Nat.ne_of_lt hv
    simp only [Scm.valueF]
    rw [do_parents_ne m hvx c]
    simp only [Scm.doOp, if_neg hvx]
    congr 1
    apply List.map_congr_left
    intro p hp
    exact ih p (Nat.lt_trans (parents_lt h hp) hv)

end Qpu.CausalInference
