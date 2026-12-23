import Qpu.Application.Shor.gcd
import Qpu.Application.Shor.half
import Qpu.Application.Shor.shorBase
import Qpu.Application.Shor.shorModulus
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed

/-- Crypto (Shor), Lattice meet at 7: Shor factors the modulus 91 = 7·13 by gcd(a^(r/2) ± seed, N), and the two prime factors it extracts are the register's own constants — the smaller is rays, the larger is faces − seed. The crypto family meets the lattice. -/
theorem relation_7 : rays = gcd (half shorBase shorModulus - seed) shorModulus ∧ faces - seed = gcd (half shorBase shorModulus + seed) shorModulus := ⟨rfl, rfl⟩
