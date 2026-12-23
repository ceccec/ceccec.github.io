import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.CausalInference

/-- Theorem 31 (heterogeneous effects, averaged). If every unit's potential outcome under
treatment exceeds its control outcome by at most `d`, the summed (hence average) effect is at
most `d`: `Σ y₁ ≤ Σ y₀ + d·N`. -/
theorem hte_bounded_average (y₁ y₀ : Nat → Nat) (d : Nat) :
    ∀ l : List Nat, (∀ u ∈ l, y₁ u ≤ y₀ u + d) → (l.map y₁).sum ≤ (l.map y₀).sum + d * l.length
  | [], _ => by simp
  | a :: l, h => by
    simp only [List.map_cons, List.sum_cons, List.length_cons, Nat.mul_succ]
    have h1 := h a List.mem_cons_self
    have h2 := hte_bounded_average y₁ y₀ d l (fun u hu => h u (List.mem_cons_of_mem a hu))
    omega

end Qpu.CausalInference
