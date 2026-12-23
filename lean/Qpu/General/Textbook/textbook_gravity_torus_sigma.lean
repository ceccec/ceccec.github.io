import Qpu.General.Lattice.n
import Qpu.General.Octave.c

/-- the reflection σₙ(x) = n − x is an involution on 0 to n, and the half-turn c is the fixed centre of σ₂꜀ (σ₃₆₀ fixes 180); a bridge-strength statement, not a physics claim. From Mathlib's `tsub_tsub_cancel_of_le` and `add_tsub_cancel_right`, through the instances `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd` and `contravariant_lt_of_covariant_le` (examples: clay-reflection) -/
theorem textbook_gravity_torus_sigma (n x c : Nat) (h : x ≤ n) : n - (n - x) = x ∧ (c + c) - c = c :=
  ⟨tsub_tsub_cancel_of_le h, add_tsub_cancel_right c c⟩
