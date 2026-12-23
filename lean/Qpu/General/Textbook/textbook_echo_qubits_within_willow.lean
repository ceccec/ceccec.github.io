import Qpu.Processing.QuantumProcessor.Coupler.willow

/-- qubits a figure uses within the qubits a text names within the processor's are counted in the same order, and the first lie within the last (65 ≤ 103 ≤ 105 on Willow). From Mathlib's `Finset.card_le_card`, `Finset.Subset.trans` (examples: echo-benchmark) -/
theorem textbook_echo_qubits_within_willow {Q : Type} (figure text willow : Finset Q) (h1 : figure ⊆ text) (h2 : text ⊆ willow) :
  figure.card ≤ text.card ∧ text.card ≤ willow.card ∧ figure ⊆ willow :=
  ⟨Finset.card_le_card h1, Finset.card_le_card h2, Finset.Subset.trans h1 h2⟩
