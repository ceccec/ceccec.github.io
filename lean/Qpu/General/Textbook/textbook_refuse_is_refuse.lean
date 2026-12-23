
/-- an even order r with x = a^(r/2) gives N ∣ x² − 1 = (x + 1)(x − 1), so gcd(x ± 1, N) are the candidate factors (2 has order 6 modulo 21, x = 8, splitting 21 into 3 and 7). From Mathlib's `Nat.sq_sub_sq` and `one_pow` (examples: algorithm-shor-odd-order) -/
theorem textbook_refuse_is_refuse (N x : ℕ) (h : N ∣ x ^ 2 - 1) : N ∣ (x + 1) * (x - 1) := by
  have e := Nat.sq_sub_sq x 1
  rw [one_pow] at e
  rwa [e] at h
