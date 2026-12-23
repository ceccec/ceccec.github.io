import Qpu.General.MlDsa.k

/-- a search resumed from the centre it reached covers the same centres as one search of both budgets: (start + k) + m = start + (k + m). From Mathlib's `add_assoc` (examples: algorithm-factor-continues) -/
theorem textbook_search_resumes (start k m : Nat) : (start + k) + m = start + (k + m) := add_assoc start k m
