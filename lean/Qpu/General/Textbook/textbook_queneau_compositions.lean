import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k

/-- k choices on each of n strips are k^n compositions, the functions from strips to choices (Queneau: ten on fourteen, 10^14 poems). From Mathlib's `Fintype.card_fun` and `Fintype.card_fin` (examples: textbook-queneau, textbook-prose-queneau, fold-combinatorics) -/
theorem textbook_queneau_compositions (n k : Nat) : Fintype.card (Fin n → Fin k) = k ^ n := by
  simp only [Fintype.card_fun, Fintype.card_fin]
