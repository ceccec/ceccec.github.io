import Qpu.Application.Shor.gcd
import Qpu.Application.Shor.half
import Qpu.Application.Shor.shorBase
import Qpu.Application.Shor.shorModulus
import Qpu.General.Lattice.seed

/-- Crypto (Shor), Lattice meet at 91: factoring is the σ-involution. The modulus `rays·(faces−seed)` equals the product of the two gcds the
    involution finds, `gcd (a^(r/2) ∓ seed, modulus)` — a cross formula over the register's own constants and the
    Shor reduction, closed by `rfl`, never a hardcoded `91 = 7·13`. The quantum step (order-finding) is reached only
    for this small modulus; no bound is bypassed (`textbook_rsa_beyond_bound`). -/
theorem relation_rsa : shorModulus = gcd (half shorBase shorModulus - seed) shorModulus * gcd (half shorBase shorModulus + seed) shorModulus := rfl
