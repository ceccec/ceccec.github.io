
/-- Euler's totient at twice an odd prime, φ(2p) = p − 1: φ(74) = 36, the degree of the cyclotomic factor Φ₇₄ of 2^999 + 1 and the meaning of relation_36. From Mathlib's `Nat.totient_mul`, `Nat.coprime_primes`, `Nat.prime_two`, `Nat.totient_two`, `Nat.totient_prime` and `one_mul` (examples: clay-register) -/
theorem textbook_euler_totient (p : Nat) (hp : p.Prime) (h2 : p ≠ 2) : Nat.totient (2 * p) = p - 1 := by
  rw [Nat.totient_mul ((Nat.coprime_primes Nat.prime_two hp).mpr h2.symm), Nat.totient_two, Nat.totient_prime hp, one_mul]
