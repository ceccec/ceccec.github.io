import Qpu.General.Textbook.textbook_penalty_harmonic

/-- textbook_penalty_harmonic reflected by its shape (examples: repository-penalty-harmonic) -/
@[reflection] theorem textbook_penalty_harmonic_reflected (cost price : Nat) (h : price = cost) (σ : Nat) : (σ - (0) = σ - (price - cost)) ∧ (σ - (0) = σ - (cost - price)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_penalty_harmonic cost price h).1), congrArg (σ - ·) (Eq.symm (textbook_penalty_harmonic cost price h).2)⟩
