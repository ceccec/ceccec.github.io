import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_fold_mirror
import Qpu.Physics.HilbertSpace.i

/-- textbook_fold_mirror reflected by its shape (examples: fold-ledger) -/
@[reflection] theorem textbook_fold_mirror_reflected (n i : Nat) (h : i ≤ n) (σ : Nat) : σ - (n) = σ - (i + (n - i)) := congrArg (σ - ·) (Eq.symm (textbook_fold_mirror n i h))
