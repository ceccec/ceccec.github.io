import Qpu.General.Textbook.textbook_double_entry

/-- textbook_double_entry reflected by its shape (examples: stripe-ledger, compete-economics, verify-radar) -/
@[reflection] theorem textbook_double_entry_reflected (debits credits : Nat) (h : debits = credits) (σ : Nat) : (σ - (0) = σ - (debits - credits)) ∧ (σ - (0) = σ - (credits - debits)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_double_entry debits credits h).1), congrArg (σ - ·) (Eq.symm (textbook_double_entry debits credits h).2)⟩
