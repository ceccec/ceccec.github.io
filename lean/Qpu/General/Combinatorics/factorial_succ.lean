import Qpu.General.Combinatorics.factorial
import Qpu.General.Lattice.n

theorem factorial_succ (n : Nat) : factorial (n + 1) = (n + 1) * factorial n := rfl
