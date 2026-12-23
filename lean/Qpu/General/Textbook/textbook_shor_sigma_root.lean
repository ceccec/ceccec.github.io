
/-- a nontrivial square root of one splits its modulus: if N divides (x − 1)(x + 1) but neither x − 1 nor x + 1, then gcd(x − 1, N) is neither 1 nor N, as 64 is for 91 = 7 · 13. From Mathlib's `Nat.Coprime.dvd_mul_left` (examples: algorithm-shor-91, clay-relation-rsa) -/
theorem textbook_shor_sigma_root (N x : Nat) (h : N ∣ (x - 1) * (x + 1)) (h1 : ¬ N ∣ x - 1) (h2 : ¬ N ∣ x + 1) :
    Nat.gcd (x - 1) N ≠ 1 ∧ Nat.gcd (x - 1) N ≠ N :=
  ⟨fun hg => h2 ((Nat.Coprime.dvd_mul_left (Nat.Coprime.symm hg)).mp h), fun hg => h1 (hg ▸ Nat.gcd_dvd_left (x - 1) N)⟩
