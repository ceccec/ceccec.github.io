import Qpu.General.MlDsa.omega

/-- a decode row says prime only after testing: a factor d ≥ 2 that is not prime has a prime factor m < d, so a divisor the reduction returns, such as 21 of 105, is split further. From Mathlib's `Nat.exists_prime_and_dvd` and `lt_of_le_of_ne` (examples: algorithm-factor-order-composite) -/
theorem textbook_decode_rows_tested (d : Nat) (h1 : 2 ≤ d) (hd : ¬ d.Prime) : ∃ m, m.Prime ∧ m ∣ d ∧ m < d := by
  obtain ⟨m, hm, hmd⟩ := Nat.exists_prime_and_dvd (show d ≠ 1 by omega)
  exact ⟨m, hm, hmd, lt_of_le_of_ne (Nat.le_of_dvd (by omega) hmd) (fun e => hd (e ▸ hm))⟩
