import Qpu.General.Lattice.n

/-- e^(2πi/n) has order n, so T's phase ω = e^(2πi/8) has order 8, above the order 4 of S's i = e^(2πi/4). From Mathlib's `Complex.isPrimitiveRoot_exp` and `IsPrimitiveRoot.eq_orderOf`, through the instance `Nat.instAtLeastTwoHAddOfNat` (examples: algorithm-solovay-kitaev) -/
theorem textbook_solovay_kitaev (n : ℕ) (h : n ≠ 0) : orderOf (Complex.exp (2 * Real.pi * Complex.I / n)) = n :=
  (Complex.isPrimitiveRoot_exp n h).eq_orderOf.symm
