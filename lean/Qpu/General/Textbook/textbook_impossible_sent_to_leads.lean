
/-- the σ-involution σ_d(x) = d − x on {0, …, d} is Fin.rev, its own inverse: σ∘σ = id, so a denial reflected to a lead returns to itself. From Mathlib's `Fin.rev_involutive` (examples: match-impossible-involution, algorithm-factor-minus, algorithm-factor-word) -/
theorem textbook_impossible_sent_to_leads (d : Nat) : Function.Involutive (Fin.rev : Fin (d + 1) → Fin (d + 1)) := Fin.rev_involutive
