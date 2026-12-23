import Qpu.General.MlDsa.k

/-- Grover's rotation: after k iterations the start at angle θ from the unmarked plane sits at (2k + 1)θ, so when that is a right angle the marked item is read with certainty (two qubits: θ = 30°, one iteration turns to 90°). From Mathlib's `Real.sin_pi_div_two`, `one_pow`, `Nat.instAtLeastTwoHAddOfNat` (examples: algorithm-grover) -/
theorem textbook_grover_one_iteration (k : Nat) (θ : ℝ) (h : (2 * k + 1) * θ = Real.pi / 2) : Real.sin ((2 * k + 1) * θ) ^ 2 = 1 := by
  rw [h, Real.sin_pi_div_two, one_pow]
