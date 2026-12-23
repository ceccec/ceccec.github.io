import Qpu.General.Lattice.n
import Qpu.General.MlDsa.omega

/-- the size remark accompanying Gottesman–Knill: n stabilizer generators of 2n + 1 bits each, n(2n + 1) = 2n² + n bits (Aaronson–Gottesman 2004, §III), are fewer than the 2ⁿ amplitudes of the state for every n ≥ 7, the bound sharp (210 < 1024 at n = 10); an instance of polynomial below exponential, proved by Mathlib's `Nat.le_induction`; the update theorem itself is not stated here (examples: algorithm-gottesman-knill) -/
theorem textbook_gottesman_knill (n : ℕ) (h : 7 ≤ n) : 2 * (n * n) + n < 2 ^ n := by
  induction n, h using Nat.le_induction with
  | base => decide
  | succ n hn ih =>
    have sq : (n + 1) * (n + 1) = n * n + 2 * n + 1 := by
      rw [Nat.add_mul, Nat.mul_add, Nat.mul_one, Nat.one_mul]
      omega
    rw [sq, Nat.pow_succ]
    have : 4 * n + 3 ≤ 2 * (n * n) + n := by
      have : 7 * n ≤ n * n := Nat.mul_le_mul_right n hn
      omega
    omega
