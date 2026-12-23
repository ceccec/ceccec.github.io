import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_double_torus

/-- textbook_double_torus reflected by its shape (examples: stripe-fusion, algorithm-factor-test-integer) -/
@[reflection] theorem textbook_double_torus_reflected (n : Nat) (σ : Nat) (hσ0 : (n + 1) ≤ σ) : (σ - (n + 1) < σ - (n)) ∧ (σ - (n) = σ - (n + 1 - 1)) := ⟨Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_double_torus n).1 hσ0) (textbook_double_torus n).1, congrArg (σ - ·) (Eq.symm (textbook_double_torus n).2)⟩
