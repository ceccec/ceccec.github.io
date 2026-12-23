
/-- The tuning: the key 432 has digital root 9 (4 + 3 + 2), so the key sits in the trinity 3, 6, 9 and its reflection 1. -/
theorem key_trinity : 4 + 3 + 2 = 9 ∧ 432 % 9 = 0 ∧ 10 - 9 = 1 := by decide
