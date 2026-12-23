import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_bilinear_symmetry

/-- textbook_bilinear_symmetry reflected by its shape (examples: clay-register) -/
@[reflection] theorem textbook_bilinear_symmetry_reflected (a b : Nat) (σ : Nat) : σ - (b * a) = σ - (a * b) := congrArg (σ - ·) (Eq.symm (textbook_bilinear_symmetry a b))
