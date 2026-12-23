import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b
import Qpu.General.Sha3.l

namespace Qpu.CausalInference

/-- Theorem 22. A sum of values each at most `b` is at most `b` times the count. -/
theorem sum_le_mul_length (f : Nat → Nat) (b : Nat) :
    ∀ l : List Nat, (∀ a ∈ l, f a ≤ b) → (l.map f).sum ≤ b * l.length
  | [], _ => by simp
  | a :: l, h => by
    simp only [List.map_cons, List.sum_cons, List.length_cons, Nat.mul_succ]
    have h1 := h a List.mem_cons_self
    have h2 := sum_le_mul_length f b l (fun u hu => h u (List.mem_cons_of_mem a hu))
    omega

end Qpu.CausalInference
