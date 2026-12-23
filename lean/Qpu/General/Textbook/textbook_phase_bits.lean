import Qpu.General.Lattice.n

/-- a positive n lies between consecutive powers of two, 2^⌊log₂ n⌋ ≤ n < 2^(⌊log₂ n⌋ + 1): the phase's 3888 milliseconds lie between 2^11 and 2^12, eleven full bits. From Mathlib's `Nat.pow_log_le_self` and `Nat.lt_pow_succ_log_self` (examples: seal-entropy) -/
theorem textbook_phase_bits (n : Nat) (hn : n ≠ 0) : 2 ^ Nat.log 2 n ≤ n ∧ n < 2 ^ (Nat.log 2 n + 1) :=
  ⟨Nat.pow_log_le_self 2 hn, Nat.lt_pow_succ_log_self (by decide) n⟩
