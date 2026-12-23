import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.i

/-- the family sets are mixed-radix indices, one digit per radix, |Π i, Fin (r i)| = ∏ r i. From Mathlib's `Fintype.card_pi`, `Finset.prod_congr` and `Fintype.card_fin` (examples: textbook-sets, textbook-set) -/
theorem textbook_workspace_sets (k : Nat) (r : Fin k → Nat) : Fintype.card ((i : Fin k) → Fin (r i)) = ∏ i, r i := by
  rw [Fintype.card_pi]; exact Finset.prod_congr rfl fun i _ => Fintype.card_fin (r i)
