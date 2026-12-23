import Qpu.Processing.QuantumGate.g

/-- priority, filing and grant are ordered: what is ordered pairwise is ordered through, in any preorder. From Mathlib's `le_trans` (examples: patents-read) -/
theorem textbook_patent_dates_ordered {α : Type*} [Preorder α] (p f g : α) (h₁ : p ≤ f) (h₂ : f ≤ g) : p ≤ g := le_trans h₁ h₂
