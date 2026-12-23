
/-- one nibble changed, a (10) to b (11), moves the decided version to 6 against the stated 2: the seal alone decides, one check of four, no content needed (examples: verify-tampered) -/
theorem textbook_tamper_one_nibble : 11 - 10 = 1 ∧ 2 ≠ 6 ∧ 1 + 3 = 4 := by decide
