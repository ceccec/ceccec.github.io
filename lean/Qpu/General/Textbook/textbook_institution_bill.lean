import Qpu.General.Octave.c

/-- an institution within its cap of users never pays more than the cap's bill: in any ordered semiring (ℕ among them) users times a nonnegative price is monotone in the users, u ≤ c gives u · p ≤ c · p. From Mathlib's `mul_le_mul_of_nonneg_right` (examples: textbook-institution) -/
theorem textbook_institution_bill {α : Type*} [Mul α] [Zero α] [Preorder α] [MulPosMono α] (u c p : α) (h : u ≤ c)
    (hp : 0 ≤ p) : u * p ≤ c * p :=
  mul_le_mul_of_nonneg_right h hp
