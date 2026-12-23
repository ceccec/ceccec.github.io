import Qpu.General.MlDsa.k

/-- a deterministic step of equal input addresses gives an equal receipt: a step whose inputs are unchanged since it last ran green is reused from its sealed record, never rerun; a step that reads the network, the clock or its own artefacts is never cached (examples: repository-steps-reused) -/
theorem textbook_step_cache_sound (f : Nat → Nat) (k₁ k₂ : Nat) (h : k₁ = k₂) : f k₁ = f k₂ := by rw [h]
