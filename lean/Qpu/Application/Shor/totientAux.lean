import Qpu.Application.Shor.gcd
import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k


/-- Euler's totient by counting the coprimes (the crypto/number-theory φ the multiplicative period divides), via the gcd above -/
def totientAux : Nat → Nat → Nat → Nat | 0, _, acc => acc | k + 1, n, acc => totientAux k n (if gcd (k + 1) n = 1 then acc + 1 else acc)
