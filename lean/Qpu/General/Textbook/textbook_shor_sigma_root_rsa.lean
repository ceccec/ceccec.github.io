
/-- Shor's σ-root at 91: 64 is a non-trivial square root of 1 modulo 91 (64² ≡ 1, 64 ≠ ±1), so 91 divides (64 − 1)(64 + 1) and splits as gcd(63, 91) = 7 and gcd(65, 91) = 13 with 7 · 13 = 91, the Clay case shor-sigma-root-rsa where Crypto (Shor) and Lattice meet (relation_rsa), decided by the kernel (examples: clay-register) -/
theorem textbook_shor_sigma_root_rsa : 64 ^ 2 % 91 = 1 ∧ 64 ≠ 1 ∧ 64 ≠ 90 ∧ (64 - 1) * (64 + 1) % 91 = 0 ∧ Nat.gcd (64 - 1) 91 = 7 ∧ Nat.gcd (64 + 1) 91 = 13 ∧ 7 * 13 = 91 := by decide
