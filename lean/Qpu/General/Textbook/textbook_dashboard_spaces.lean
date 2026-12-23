import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.i

/-- the input space of a tool is the product of its enumerable facets: |Π i, Fin (f i)| = ∏ f i (leads 2 · 2 · 2 · 2 · 5 = 80, algorithm 7 · 19 · 1 · 2 · 6 · 1 · 1 · 8 · 2 · 11 = 280,896). From Mathlib's `Fintype.card_pi`, `Finset.prod_congr` and `Fintype.card_fin` (examples: dashboard-index) -/
theorem textbook_dashboard_spaces (k : Nat) (f : Fin k → Nat) : Fintype.card ((i : Fin k) → Fin (f i)) = ∏ i, f i := by
  rw [Fintype.card_pi]; exact Finset.prod_congr rfl fun i _ => Fintype.card_fin (f i)
