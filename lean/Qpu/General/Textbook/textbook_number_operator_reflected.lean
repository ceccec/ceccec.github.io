import Qpu.General.Textbook.textbook_number_operator

/-- textbook_number_operator reflected by its shape, conjunction (examples: chemistry-jordan-wigner-number) -/
@[reflection] theorem textbook_number_operator_reflected (σ : Nat) : (σ - (0) = σ - ((1 - 1) / 2)) ∧ (σ - (1) = σ - ((1 + 1) / 2)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_number_operator).1), congrArg (σ - ·) (Eq.symm (textbook_number_operator).2)⟩
