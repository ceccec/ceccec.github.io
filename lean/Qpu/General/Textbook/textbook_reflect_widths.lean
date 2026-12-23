import Qpu.General.Lattice.n

/-- a cut of t nibbles into n faces gives each face the quotient q = t / n wide and the first r = t % n faces one wider, and the widths add back to t: (n − r) · q + r · = t. From Mathlib's `mul_add_one`, `add_assoc`, `add_mul`, `tsub_add_cancel_of_le`, `Nat.div_add_mod`, `Nat.mod_lt`, `Distrib.leftDistribClass`, `Distrib.rightDistribClass`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `LT.lt.le` (examples: fold-reflect-widths) -/
theorem textbook_reflect_widths (t n : Nat) (hn : 0 < n) : (n - t % n) * (t / n) + t % n * (t / n + 1) = t := by
  rw [mul_add_one, ← add_assoc, ← add_mul, tsub_add_cancel_of_le (Nat.mod_lt t hn).le, Nat.div_add_mod]
