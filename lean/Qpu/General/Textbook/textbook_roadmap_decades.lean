import Qpu.General.Lattice.n
import Qpu.General.Sha3.b

/-- n decades from bᵐ reach b^(m+n): powers multiply by adding exponents (100 · 10⁴ = 10⁶). From Mathlib's `pow_add` (examples: roadmap-all) -/
theorem textbook_roadmap_decades (b m n : ℕ) : b ^ m * b ^ n = b ^ (m + n) := (pow_add b m n).symm
