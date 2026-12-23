import Qpu.General.MlDsa.k


def mint : Nat → Nat | 0 => 1 | k + 1 => mint k + mint k
