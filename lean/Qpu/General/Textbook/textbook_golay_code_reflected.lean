
/-- textbook_golay_code reflected by its shape (examples: ftqc-all) -/
@[reflection] theorem textbook_golay_code_reflected : (2 ^ 11) = (Nat.choose 23 0 + Nat.choose 23 1 + Nat.choose 23 2 + Nat.choose 23 3) ∧ (11) = (23 - 12) ∧ (3) = ((7 - 1) / 2) := by decide
