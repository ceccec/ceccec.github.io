import Qpu.General.Lattice.n

/-- every positive integer n sits between 2^k and 2^(k+1) for k = log₂ n, so its bit length is k + 1 and a comparison of widths is a comparison of these powers, not a register ceiling. From Mathlib's `Nat.pow_log_le_self` and `Nat.lt_pow_succ_log_self` (examples: match-rsa-2048) -/
theorem textbook_rsa_beyond_bound (n : Nat) (h : n ≠ 0) : 2 ^ Nat.log 2 n ≤ n ∧ n < 2 ^ (Nat.log 2 n + 1) :=
  ⟨Nat.pow_log_le_self 2 h, Nat.lt_pow_succ_log_self Nat.one_lt_two n⟩
