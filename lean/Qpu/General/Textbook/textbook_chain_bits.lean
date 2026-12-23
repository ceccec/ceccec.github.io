import Qpu.General.MlDsa.k

/-- k hex digits of four bits each carry 4k bits: 16^k = 2^(4k) addresses (thirty-two digits are 128 bits, 16^32 = 2^128 addresses a stream may link). From Mathlib's `pow_mul` (examples: verify-scan) -/
theorem textbook_chain_bits (k : Nat) : (16 : Nat) ^ k = 2 ^ (4 * k) := by
  rw [pow_mul]; rfl
