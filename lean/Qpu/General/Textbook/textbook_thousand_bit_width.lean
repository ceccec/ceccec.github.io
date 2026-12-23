import Qpu.General.Lattice.n
import Qpu.General.MlDsa.omega

/-- 2^n + 1 has exactly n + 1 bits for n ≥ 1: ⌊log₂(2^n + 1)⌋ = n, since 2^n ≤ 2^n + 1 < 2^(n+1), proved structurally (N = 2^999 + 1 has 1000 bits, never computed). From Mathlib's `Nat.log_eq_iff` (examples: algorithm-factor-1000-bit, fold-speak-thousand, chat-thousand) -/
theorem textbook_thousand_bit_width (n : Nat) (hn : 1 ≤ n) : Nat.log 2 (2 ^ n + 1) = n := by
  rw [Nat.log_eq_iff (Or.inr ⟨by decide, Nat.succ_ne_zero _⟩), Nat.pow_succ]
  have := Nat.one_lt_two_pow (n := n) (by omega)
  omega
