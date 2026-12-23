import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.H

/-- directories sorted by how a machine may read each number the sum of the kinds' sizes, |s| = Σ_b |{a ∈ s | f a = b}|. From Mathlib's `Finset.card_eq_sum_card_fiberwise` (examples: discover-lead-registry, discover-directories-keyed) -/
theorem textbook_mcp_directories {α β : Type*} [DecidableEq β] (f : α → β) (s : Finset α) (t : Finset β)
    (H : ∀ x ∈ s, f x ∈ t) : s.card = ∑ b ∈ t, (s.filter fun a => f a = b).card :=
  Finset.card_eq_sum_card_fiberwise H
