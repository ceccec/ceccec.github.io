import Qpu.General.Lattice.n
import Qpu.Physics.HilbertSpace.i

/-- the converse of textbook_fold_mirror, proved. From Mathlib's `add_tsub_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: fold-ledger) -/
@[reflection] theorem textbook_fold_mirror_converse (n i : Nat) : (i + (n - i) = n) → (i ≤ n) :=
  fun hc => add_tsub_cancel_iff_le.mp hc
