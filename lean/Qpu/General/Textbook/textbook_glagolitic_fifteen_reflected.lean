import Qpu.General.Textbook.textbook_glagolitic_fifteen

/-- textbook_glagolitic_fifteen reflected by its shape, conjunction (examples: match-glagolitic) -/
@[reflection] theorem textbook_glagolitic_fifteen_reflected (σ : Nat) : (σ - (15) = σ - (10 + 5)) ∧ (σ - (15) = σ - (3 * 5)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_glagolitic_fifteen).1), congrArg (σ - ·) (Eq.symm (textbook_glagolitic_fifteen).2)⟩
