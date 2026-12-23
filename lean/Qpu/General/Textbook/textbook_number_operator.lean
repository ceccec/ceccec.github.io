
/-- the number operator of a mode has the eigenvalues 0 and 1: it is 1 less z, halved, where z is 1 for the empty mode and minus 1 for the filled one, so (1 - 1) / 2 = 0 and (1 + 1) / 2 = 1 (examples: chemistry-jordan-wigner-number) -/
theorem textbook_number_operator : (1 - 1) / 2 = 0 ∧ (1 + 1) / 2 = 1 := by decide
