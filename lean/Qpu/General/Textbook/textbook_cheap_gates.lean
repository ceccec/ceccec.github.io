
/-- however many refusals a gate answers, each writes nothing, and any number times zero is zero. From Mathlib's `MulZeroClass.mul_zero` (examples: legal-court, legal-court-rules) -/
theorem textbook_cheap_gates (refusals : Nat) : refusals * 0 = 0 := mul_zero refusals
