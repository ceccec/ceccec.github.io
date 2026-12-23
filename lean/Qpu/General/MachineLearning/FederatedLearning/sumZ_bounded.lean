import Qpu.General.MachineLearning.FederatedLearning.sumZ
import Qpu.General.MachineLearning.FederatedLearning.sumZ_cons
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- Every element in `[lo, hi]` → the sum lies in `[lo·|l|, hi·|l|]`. -/
theorem sumZ_bounded (lo hi : Int) : ∀ (l : List Int), (∀ x ∈ l, lo ≤ x ∧ x ≤ hi) →
    lo * (l.length : Int) ≤ sumZ l ∧ sumZ l ≤ hi * (l.length : Int) := by
  intro l
  induction l with
  | nil => intro _; simp [sumZ]
  | cons x xs ih =>
    intro h
    have hx := h x (List.mem_cons.2 (Or.inl rfl))
    have hs := ih (fun y hy => h y (List.mem_cons_of_mem x hy))
    rw [sumZ_cons, List.length_cons, Int.natCast_add, Int.natCast_one, Int.mul_add, Int.mul_one,
      Int.mul_add, Int.mul_one]
    omega

end Qpu.Federated
