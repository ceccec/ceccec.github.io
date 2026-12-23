import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.Processing.Anyon.fibAux

/-- One Fibonacci step, for every fuel, seed pair. -/
theorem fibAux_step (a b k : Nat) : fibAux (k + 1) a b = fibAux k b (a + b) := rfl
