import Qpu.General.Lattice.n
import Qpu.Physics.HilbertSpace.i

/-- piece i and its mirror n − i sum to the boundary n. From Mathlib's `add_tsub_cancel_of_le`, through the instances `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: fold-ledger) -/
theorem textbook_fold_mirror (n i : Nat) (h : i ≤ n) : i + (n - i) = n := add_tsub_cancel_of_le h
