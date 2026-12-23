import Qpu.General.Lattice.n

/-- three divides 2^n + 1 for every odd n, since x + y divides x^n + y^n for odd n (2^999 + 1 mod 3 = 0, the thousand-bit test integer's smallest prime factor). From Mathlib's `Odd.nat_add_dvd_pow_add_pow`, `one_pow` (examples: algorithm-factor-1000-bit) -/
theorem textbook_thousand_bit_three_divides (n : Nat) (hn : Odd n) : 3 ∣ 2 ^ n + 1 := by
  have e := Odd.nat_add_dvd_pow_add_pow 2 1 hn
  rwa [one_pow] at e
