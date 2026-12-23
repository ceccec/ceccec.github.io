import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.ZeroShot

/-- Pigeonhole on naturals: a duplicate-free list of numbers below `m` has at most `m` entries. -/
theorem nodup_lt_length_le (m : Nat) : ∀ (l : List Nat), l.Nodup → (∀ x ∈ l, x < m) → l.length ≤ m := by
  induction m with
  | zero =>
    intro l _ h
    cases l with
    | nil => exact Nat.le_refl 0
    | cons x xs => exact absurd (h x List.mem_cons_self) (Nat.not_lt_zero x)
  | succ m ih =>
    intro l hn h
    by_cases hm : m ∈ l
    · have h1 := List.length_erase_of_mem hm
      have h2 := ih (l.erase m) (hn.erase m) (fun x hx => by
        have hx' := h x (List.mem_of_mem_erase hx)
        have hne : x ≠ m := fun e => hn.not_mem_erase (e ▸ hx)
        omega)
      omega
    · have h2 := ih l hn (fun x hx => by
        have := h x hx
        have : x ≠ m := fun e => hm (e ▸ hx)
        omega)
      omega

end Qpu.ZeroShot
