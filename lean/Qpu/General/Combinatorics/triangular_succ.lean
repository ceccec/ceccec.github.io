import Qpu.General.Combinatorics.triangular
import Qpu.General.Lattice.n

theorem triangular_succ (n : Nat) : triangular (n + 1) = (n + 1) + triangular n := rfl
