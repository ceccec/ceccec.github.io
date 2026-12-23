import Qpu.General.Sha3.l

namespace Qpu.CausalInference

theorem filter_filter_not {α : Type} (p : α → Bool) :
    ∀ l : List α, (l.filter (fun a => !p a)).filter p = []
  | [] => rfl
  | a :: l => by
    by_cases h : p a = true
    · simp [h, filter_filter_not p l]
    · simp [h, filter_filter_not p l]

end Qpu.CausalInference
