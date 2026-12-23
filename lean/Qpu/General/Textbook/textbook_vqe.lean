
/-- the variational bound for H = Z: probabilities p₀ + p₁ = 1 give the energy ⟨Z⟩ = p₀ − p₁ ≥ −1, the least eigenvalue of Z, reached at p₁ = 1. From Mathlib's `neg_le_sub_iff_le_add`, `add_assoc`, `le_add_of_nonneg_left` and `add_nonneg`, through the instances `IsOrderedAddMonoid.toAddLeftMono`, `Real.instIsOrderedAddMonoid` and `covariant_swap_add_of_covariant_add` (examples: algorithm-vqe, circuit-phased-xz) -/
theorem textbook_vqe (p₀ p₁ : ℝ) (h0 : 0 ≤ p₀) (h : p₀ + p₁ = 1) : -1 ≤ p₀ - p₁ := by
  rw [neg_le_sub_iff_le_add, ← h, ← add_assoc]
  exact le_add_of_nonneg_left (add_nonneg h0 h0)
