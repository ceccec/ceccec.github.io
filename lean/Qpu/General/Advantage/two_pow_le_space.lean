import Qpu.Physics.Laureate.space

namespace Advantage

/-- The space is at least two to the power of the reads, when every side offers at least two choices. -/
theorem two_pow_le_space (sizes : List Nat) (h : ∀ s ∈ sizes, 2 ≤ s) : 2 ^ sizes.length ≤ space sizes := by
  induction sizes with
  | nil => exact Nat.le_refl 1
  | cons s rest ih =>
    have hs : 2 ≤ s := h s (List.mem_cons_self ..)
    have hr : 2 ^ rest.length ≤ space rest := ih fun x hx => h x (List.mem_cons_of_mem _ hx)
    calc 2 ^ (s :: rest).length = 2 * 2 ^ rest.length := by rw [List.length_cons, Nat.pow_succ, Nat.mul_comm]
      _ ≤ s * space rest := Nat.mul_le_mul hs hr

end Advantage
