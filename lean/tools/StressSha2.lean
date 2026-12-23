import Mathlib.Data.Nat.Prime.Basic
import Qpu.General.Lattice.n
import Qpu.General.Sha2

namespace StressSha2
open Sha2

/-- Every prime the port uses is prime by Mathlib's own definition. -/
theorem primes_are_prime : ∀ p ∈ primes 80, Nat.Prime p := by decide +kernel

/-- No prime below the largest one the port uses is skipped. -/
theorem primes_complete : ∀ n < 410, Nat.Prime n → n ∈ primes 80 := by decide +kernel

/-- The dual: with one prime too few the claim is refuted, so the test can fail. -/
theorem primes_complete_dual : ¬ (∀ n < 410, Nat.Prime n → n ∈ primes 79) := by decide +kernel

/-- The integer roots the round constants are cut from are the floor roots, for the cube root of each of the 80 primes. -/
theorem cube_roots_floor : ∀ p ∈ primes 80, (iroot 3 (p * 2 ^ (3 * 64))) ^ 3 ≤ p * 2 ^ (3 * 64) ∧ p * 2 ^ (3 * 64) < (iroot 3 (p * 2 ^ (3 * 64)) + 1) ^ 3 := by decide +kernel

/-- The square roots agree with Mathlib's `Nat.sqrt`. -/
theorem square_roots_sqrt : ∀ p ∈ primes 16, iroot 2 (p * 2 ^ (2 * 64)) = Nat.sqrt (p * 2 ^ (2 * 64)) := by decide +kernel

end StressSha2
