import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.H

/-- requests sorted by the kind each belongs to number the sum of the kinds' sizes, |s| = Σ_b |{a ∈ s | f a = b}| (clay's three, processor's three and roadmap's seven are thirteen requests; six dashboard cells and seven examples the same thirteen). From Mathlib's `Finset.card_eq_sum_card_fiberwise` (examples: e2e-requests) -/
theorem textbook_e2e_combos {α β : Type*} [DecidableEq β] (f : α → β) (s : Finset α) (t : Finset β)
    (H : ∀ x ∈ s, f x ∈ t) : s.card = ∑ b ∈ t, (s.filter fun a => f a = b).card :=
  Finset.card_eq_sum_card_fiberwise H
