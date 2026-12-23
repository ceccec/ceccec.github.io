import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Xai

theorem mem_le_sum (l : List Nat) (a : Nat) (h : a ∈ l) : a ≤ l.sum := by
  induction l with
  | nil => simp at h
  | cons x xs ih =>
    rw [List.sum_cons]
    cases List.mem_cons.mp h with
    | inl e => omega
    | inr hm => have := ih hm; omega

end Qpu.Xai
