import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_penalty_proportional

/-- textbook_penalty_proportional reflected by its shape (examples: repository-penalty-proportional) -/
@[reflection] theorem textbook_penalty_proportional_reflected (n u : Nat) (σ : Nat) : σ - (n * u + u) = σ - ((n + 1) * u) := congrArg (σ - ·) (Eq.symm (textbook_penalty_proportional n u))
