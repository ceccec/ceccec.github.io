import Qpu.Processing.QuantumGate.g

/-- a read g that the write f undoes (f ∘ g = id) makes every further round trip the identity: (f ∘ g) ∘ (f ∘ g) = id. From Mathlib's `Function.LeftInverse.comp_eq_id`, `Function.id_comp` (examples: google-workspace-form, google-workspace-form-violations, google-workspace-response) -/
theorem textbook_workspace_round_trip {α β : Type} (f : α → β) (g : β → α) (h : Function.LeftInverse f g) : (f ∘ g) ∘ (f ∘ g) = id := by
  rw [h.comp_eq_id, Function.id_comp]
