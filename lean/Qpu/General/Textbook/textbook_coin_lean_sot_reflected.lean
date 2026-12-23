import Qpu.General.Textbook.textbook_coin_lean_sot

/-- textbook_coin_lean_sot reflected by its shape, conjunction (examples: currency-market, currency-refuse-qpu) -/
@[reflection] theorem textbook_coin_lean_sot_reflected (σ : Nat) : (σ - (122) = σ - (32 * 4 - 4 - 2)) ∧ ((122) ≠ (29)) ∧ ((122) ≠ (29 * 8)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_coin_lean_sot).1), Ne.symm (textbook_coin_lean_sot).2.1, Ne.symm (textbook_coin_lean_sot).2.2⟩
