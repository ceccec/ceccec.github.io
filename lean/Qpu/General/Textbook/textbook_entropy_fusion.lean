
/-- fusion never multiplies: f findings fused by d reactions leave f − d leads, never more than the findings (vacuum W = 1, S = k ln W = 0). From Mathlib's `tsub_le_self`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub` (examples: audit-entropy, audit-entropy-vacuum, fold-integers) -/
theorem textbook_entropy_fusion (f d : Nat) : f - d ≤ f := tsub_le_self
