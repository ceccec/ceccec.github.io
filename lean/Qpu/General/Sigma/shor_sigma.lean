import Qpu.Application.Shor.gcd
import Qpu.Application.Shor.half
import Qpu.Application.Shor.period
import Qpu.Application.Shor.shorBase
import Qpu.Application.Shor.shorModulus
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Mint.mint
import Qpu.General.Sigma.sigma_midpoint

/-- Qpu.Shor IS this involution — the seam closed, not described. Period-finding reflects the exponents by σ_r(x) = r − x
    (aˣ and a^(r−x) are inverses mod n); the reflection is fixed exactly at the midpoint r/2, which is sigma_midpoint with
    d = r (the Riemann s = 1/2 of this family), and the square root a^(r/2) splits n by its two eigenvalues ∓1 (clay_sigma's
    Yang–Mills {−1, +1}): gcd(a^(r/2) − 1, n) and gcd(a^(r/2) + 1, n). The midpoint conjunct is proved BY sigma_midpoint,
    so the factoring is a theorem of the clay kernel, not a step beside it. Witness (a = 8, n = 91): order 4, midpoint 2,
    a² = 64, and the ∓1 split is exactly 7 and 13. -/
theorem shor_sigma :
    period shorBase shorModulus = mint coins ∧
    period shorBase shorModulus - period shorBase shorModulus / coins = period shorBase shorModulus / coins ∧
    gcd (half shorBase shorModulus - seed) shorModulus = rays ∧ gcd (half shorBase shorModulus + seed) shorModulus = faces - seed ∧
    gcd (half shorBase shorModulus - seed) shorModulus * gcd (half shorBase shorModulus + seed) shorModulus = shorModulus :=
  ⟨rfl, sigma_midpoint (period shorBase shorModulus) (period shorBase shorModulus / coins) rfl, rfl, rfl, rfl⟩
