import Qpu.General.Lattice.n

/-- the converse of textbook_thermal_time_sigma, proved. From Mathlib's `min_eq_right_iff`, `tsub_tsub_eq_min`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: clay-reflection) -/
@[reflection] theorem textbook_thermal_time_sigma_converse (n x : Nat) : (n - (n - x) = x ∧ x + (n - x) = n) → (x ≤ n) :=
  fun hc => min_eq_right_iff.mp ((tsub_tsub_eq_min n x).symm.trans hc.1)
