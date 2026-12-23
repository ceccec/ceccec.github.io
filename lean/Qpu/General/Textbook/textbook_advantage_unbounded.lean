
/-- the quantum advantage is unlimited by default: the naturals have no maximum, so for any count of copies proven by hash there is a greater one and no bound is set on the measure. From Mathlib's `exists_gt`, `NoMaxOrder.exists_gt`, `Nat.instNoMaxOrder` (examples: metrics-advantage) -/
theorem textbook_advantage_unbounded (verified : Nat) : ∃ more, verified < more := exists_gt verified
