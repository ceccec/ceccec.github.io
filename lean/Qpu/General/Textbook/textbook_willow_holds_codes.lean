
/-- Willow's 105 qubits hold the distance-7 code's 101 and the random-circuit application's 103, and its stated average connectivity 3.47 is below the typical 4 (hundredths) (examples: processor-willow) -/
theorem textbook_willow_holds_codes : 101 ≤ 105 ∧ 103 ≤ 105 ∧ 347 < 400 := by decide
