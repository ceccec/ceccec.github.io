
/-- Shor's reduction, factoring as order-finding: if a^(2s) ≡ 1 (mod N) and N divides neither a^s − 1 nor a^s + 1, then gcd(a^s − 1, N) is a factor of N other than 1 and N, since (a^s − 1)(a^s + 1) = a^(2s) − 1. From Mathlib's `Nat.modEq_iff_dvd'`, `Nat.ModEq.symm`, `pow_mul'`, `mul_comm`, `Nat.sq_sub_sq`, `one_pow` and `Nat.Coprime.dvd_mul_left` (examples: algorithm-shor-reduction, algorithm-shor-beyond-bound) -/
theorem textbook_shor_reduction (N a s : Nat) (h : a ^ (2 * s) ≡ 1 [MOD N]) (ha : 1 ≤ a ^ s)
    (h1 : ¬ N ∣ a ^ s - 1) (h2 : ¬ N ∣ a ^ s + 1) : Nat.gcd (a ^ s - 1) N ≠ 1 ∧ Nat.gcd (a ^ s - 1) N ≠ N := by
  have hp : 1 ≤ a ^ (2 * s) := by rw [pow_mul']; exact Nat.one_le_pow _ _ ha
  have hd : N ∣ a ^ (2 * s) - 1 := (Nat.modEq_iff_dvd' hp).mp h.symm
  have he : (a ^ s - 1) * (a ^ s + 1) = a ^ (2 * s) - 1 := by rw [pow_mul', mul_comm, ← Nat.sq_sub_sq, one_pow]
  rw [← he] at hd
  exact ⟨fun hg => h2 ((Nat.Coprime.dvd_mul_left (Nat.Coprime.symm hg)).mp hd), fun hg => h1 (hg ▸ Nat.gcd_dvd_left (a ^ s - 1) N)⟩
