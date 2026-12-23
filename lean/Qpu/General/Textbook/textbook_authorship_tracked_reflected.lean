import Qpu.General.Textbook.textbook_authorship_tracked

/-- textbook_authorship_tracked reflected by its shape, conjunction (examples: match-doi-own, match-doi-external) -/
@[reflection] theorem textbook_authorship_tracked_reflected (σ : Nat) : (σ - (1) = σ - (1)) ∧ (σ - (0) = σ - (0)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_authorship_tracked).1), congrArg (σ - ·) (Eq.symm (textbook_authorship_tracked).2)⟩
