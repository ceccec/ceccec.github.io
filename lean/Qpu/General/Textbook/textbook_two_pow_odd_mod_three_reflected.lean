import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_two_pow_odd_mod_three

/-- textbook_two_pow_odd_mod_three reflected by its shape (examples: algorithm-factor-1000-bit) -/
@[reflection] theorem textbook_two_pow_odd_mod_three_reflected (n : Nat) (σ : Nat) : σ - (2) = σ - (2 ^ (2 * n + 1) % 3) := congrArg (σ - ·) (Eq.symm (textbook_two_pow_odd_mod_three n))
