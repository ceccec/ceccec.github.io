import Qpu.General.Lattice.n

/-- a byte is eight bits: n bytes span 256ⁿ = 2^(8n) values, so the 32-byte digest signed is 256 bits whatever the length of the text. From Mathlib's `pow_mul` (examples: seal-sign) -/
theorem textbook_signature_over_digest (n : ℕ) : (2 ^ 8) ^ n = 2 ^ (8 * n) := (pow_mul 2 8 n).symm
