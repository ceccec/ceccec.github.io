import Qpu.General.Textbook.textbook_hexbit_gateway_ftl

/-- textbook_hexbit_gateway_ftl reflected by its shape, conjunction (examples: fold-hexbit-ftl) -/
@[reflection] theorem textbook_hexbit_gateway_ftl_reflected (σ : Nat) (hσ0 : (16 ^ 10) ≤ σ) : (σ - (122) = σ - (32 * 4 - 4 - 2)) ∧ (σ - (2) = σ - (2)) ∧ (σ - (16 ^ 10) < σ - (1)) ∧ (σ - (10) = σ - (10)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_hexbit_gateway_ftl).1), congrArg (σ - ·) (Eq.symm (textbook_hexbit_gateway_ftl).2.1), Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_hexbit_gateway_ftl).2.2.1 hσ0) (textbook_hexbit_gateway_ftl).2.2.1, congrArg (σ - ·) (Eq.symm (textbook_hexbit_gateway_ftl).2.2.2)⟩
