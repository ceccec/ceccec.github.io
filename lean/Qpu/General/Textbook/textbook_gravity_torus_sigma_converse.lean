import Qpu.General.Lattice.n
import Qpu.General.Octave.c

/-- the converse of textbook_gravity_torus_sigma, proved. From Mathlib's `min_eq_right_iff`, `tsub_tsub_eq_min`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: clay-reflection) -/
@[reflection] theorem textbook_gravity_torus_sigma_converse (n x c : Nat) : (n - (n - x) = x ∧ (c + c) - c = c) → (x ≤ n) :=
  fun hc => min_eq_right_iff.mp ((tsub_tsub_eq_min n x).symm.trans hc.1)
