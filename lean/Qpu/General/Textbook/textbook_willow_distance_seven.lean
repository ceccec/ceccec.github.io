
/-- Willow's 105 qubits hold the 101 its distance-7 code uses, 97 of them the code's 49 data and 48 measure qubits (examples: match-willow) -/
theorem textbook_willow_distance_seven : 7 * 7 + (7 * 7 - 1) = 97 ∧ 97 < 101 ∧ 101 ≤ 105 := by decide
