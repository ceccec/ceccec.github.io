import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_fold_mirror
import Qpu.Physics.HilbertSpace.i

/-- the contrapositive of textbook_fold_mirror (examples: fold-ledger) -/
@[reflection] theorem textbook_fold_mirror_contrapositive (n i : Nat) : ¬ (i + (n - i) = n) → ¬ ((i ≤ n)) := fun hc hh => hc (textbook_fold_mirror n i hh)
