
/-- (a√x)² = a²x for x ≥ 0, so the quantum CHSH value 2√2, which chshValue computes in floating point, squares to 4 · 2 = 8, above the classical bound 2 squared. From Mathlib's `mul_pow` and `Real.sq_sqrt` (examples: algorithm-chsh) -/
theorem textbook_tsirelson (a x : ℝ) (hx : 0 ≤ x) : (a * Real.sqrt x) ^ 2 = a ^ 2 * x := by
  rw [mul_pow, Real.sq_sqrt hx]
