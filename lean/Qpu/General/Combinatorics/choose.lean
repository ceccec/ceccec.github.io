import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k


def choose : Nat → Nat → Nat | _, 0 => 1 | 0, _ + 1 => 0 | n + 1, k + 1 => choose n (k + 1) + choose n k
