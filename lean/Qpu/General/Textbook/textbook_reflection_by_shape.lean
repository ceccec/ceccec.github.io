import Qpu.General.Sha3.b

/-- σ reverses order under truncated subtraction (ℕ among its models), a ≤ b gives d − b ≤ d − a, and an implication gives its contrapositive. From Mathlib's `tsub_le_tsub_left` (examples: textbook-reflected) -/
theorem textbook_reflection_by_shape {α : Type*} [Preorder α] [AddCommSemigroup α] [Sub α] [OrderedSub α] [AddLeftMono α]
    (d a b : α) (h : a ≤ b) (P Q : Prop) (hpq : P → Q) : d - b ≤ d - a ∧ (¬ Q → ¬ P) :=
  ⟨tsub_le_tsub_left h d, mt hpq⟩
