import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_one_holder

/-- textbook_one_holder reflected by its shape (examples: audit-shapes-one-holder) -/
@[reflection] theorem textbook_one_holder_reflected (k : Nat) (h : 1 ≤ k) (σ : Nat) : σ - (1) = σ - (k - (k - 1)) := congrArg (σ - ·) (Eq.symm (textbook_one_holder k h))
