import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.CausalInference

/-- Theorem 23. A predicate and its negation split a list into two parts whose lengths add up. -/
theorem length_filter_partition {α : Type} (p : α → Bool) :
    ∀ l : List α, (l.filter p).length + (l.filter (fun a => !p a)).length = l.length
  | [] => rfl
  | a :: l => by
    by_cases h : p a = true
    · simp [h]
      have := length_filter_partition p l
      omega
    · simp [h]
      have := length_filter_partition p l
      omega

end Qpu.CausalInference
