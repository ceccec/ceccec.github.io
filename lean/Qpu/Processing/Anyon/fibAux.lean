import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b


def fibAux : Nat → Nat → Nat → Nat | 0, a, _ => a | k + 1, a, b => fibAux k b (a + b)
