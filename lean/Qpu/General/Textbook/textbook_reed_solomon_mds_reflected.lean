
/-- textbook_reed_solomon_mds reflected by its shape (examples: ftqc-all) -/
@[reflection] theorem textbook_reed_solomon_mds_reflected : (33) = (255 - 223 + 1) ∧ (16) = ((33 - 1) / 2) ∧ (223) = (255 - 33 + 1) ∧ (255) = (2 ^ 8 - 1) := by decide
