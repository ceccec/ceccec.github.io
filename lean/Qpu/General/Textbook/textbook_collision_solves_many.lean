import Qpu.General.MlDsa.omega

/-- a subject shared by at least two problems leaves every one of them at least one other: removing a member of a set of size k ≥ 2 leaves k − 1 ≥ 1. From Mathlib's `Finset.card_erase_of_mem` (examples: leads-collide) -/
theorem textbook_collision_solves_many {α : Type*} [DecidableEq α] (s : Finset α) (a : α) (ha : a ∈ s)
    (h : 2 ≤ s.card) : 1 ≤ (s.erase a).card := by
  rw [Finset.card_erase_of_mem ha]; omega
