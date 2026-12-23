import Qpu.General.Lattice.n

/-- two raised to any odd exponent is two modulo three: 4 ≡ 1 mod 3, so 2^(2n+1) = 4^n · 2 ≡ 2, no exponent evaluated (the lemma behind 3 dividing 2^999 + 1). From Mathlib's `Nat.ModEq.mul_right`, `Nat.ModEq.pow`, `one_pow`, `pow_succ` and `pow_mul` (examples: algorithm-factor-1000-bit) -/
theorem textbook_two_pow_odd_mod_three (n : Nat) : 2 ^ (2 * n + 1) % 3 = 2 := by
  have h : 4 ^ n * 2 ≡ 1 ^ n * 2 [MOD 3] := Nat.ModEq.mul_right 2 (Nat.ModEq.pow n rfl)
  rw [one_pow] at h
  rw [pow_succ, pow_mul]
  exact h
