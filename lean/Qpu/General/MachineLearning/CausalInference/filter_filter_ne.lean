import Qpu.General.Sha3.l

namespace Qpu.CausalInference

theorem filter_filter_ne {x v : Nat} (hvx : v ≠ x) :
    ∀ l : List (Nat × Nat),
      (l.filter (fun e => !(e.2 == x))).filter (fun e => e.2 == v) = l.filter (fun e => e.2 == v)
  | [] => rfl
  | a :: l => by
    by_cases ha : a.2 = v
    · simp [ha, hvx, filter_filter_ne hvx l]
    · by_cases hax : a.2 = x
      · simp [hax, Ne.symm hvx, filter_filter_ne hvx l]
      · simp [ha, hax, filter_filter_ne hvx l]

end Qpu.CausalInference
