import Qpu.General.Lattice.n

/-- listFactors returns the prime factorisation: for every n ≠ 0 the list of prime factors multiplies back to n and each is prime, fifteen listing as three times five. From Mathlib's `Nat.prod_primeFactorsList` and `Nat.prime_of_mem_primeFactorsList` (examples: algorithm-factor-15, algorithm-one-door) -/
theorem textbook_factor_parse_list (n : Nat) (h : n ≠ 0) : n.primeFactorsList.prod = n ∧ ∀ p ∈ n.primeFactorsList, p.Prime :=
  ⟨Nat.prod_primeFactorsList h, fun _ hp => Nat.prime_of_mem_primeFactorsList hp⟩
