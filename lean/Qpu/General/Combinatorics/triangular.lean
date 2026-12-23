import Qpu.General.Lattice.n


def triangular : Nat → Nat | 0 => 0 | n + 1 => (n + 1) + triangular n
