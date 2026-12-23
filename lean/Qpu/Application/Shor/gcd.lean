import Qpu.Application.Shor.gcdAux
import Qpu.General.Sha3.b


def gcd (a b : Nat) : Nat := gcdAux (a + b) a b
