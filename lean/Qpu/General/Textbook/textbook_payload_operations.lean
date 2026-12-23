import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.H

/-- operations sorted by scope number the sum of the scopes' sizes, |s| = Σ_b |{a ∈ s | f a = b}|. From Mathlib's `Finset.card_eq_sum_card_fiberwise` (examples: legal-court-method) -/
theorem textbook_payload_operations {α β : Type*} [DecidableEq β] (f : α → β) (s : Finset α) (t : Finset β)
    (H : ∀ x ∈ s, f x ∈ t) : s.card = ∑ b ∈ t, (s.filter fun a => f a = b).card :=
  Finset.card_eq_sum_card_fiberwise H
