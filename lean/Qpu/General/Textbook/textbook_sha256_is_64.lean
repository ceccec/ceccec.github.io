import Qpu.General.Lattice.n

/-- a hex digit is four bits: n hex digits span 16ⁿ = 2^(4n) values, so 64 hex digits hold a 256-bit SHA-256 digest. From Mathlib's `pow_mul` (examples: seal-text, match-pattern-seal) -/
theorem textbook_sha256_is_64 (n : ℕ) : (2 ^ 4) ^ n = 2 ^ (4 * n) := (pow_mul 2 4 n).symm
