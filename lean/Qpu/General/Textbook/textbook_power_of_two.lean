import Qpu.General.Lattice.n

/-- the powers of two double: 2^(n+1) = 2·2ⁿ for every n (2⁴ = 2·2³). From Mathlib's `pow_succ'` (examples: clay-register) -/
theorem textbook_power_of_two (n : ℕ) : 2 ^ (n + 1) = 2 * 2 ^ n := pow_succ' 2 n
