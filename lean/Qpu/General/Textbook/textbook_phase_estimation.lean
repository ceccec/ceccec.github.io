
/-- quantum phase estimation reads θ = k/N exactly: for a primitive N-th root of unity ζ, the amplitude Σ_{j<N} (ζᵐ)ʲ of an outcome off by m with N ∤ m vanishes, so only the true outcome survives (N = 2³ = 8, θ = 1/4 read as 2). From Mathlib's `IsPrimitiveRoot.dvd_of_pow_eq_one`, `IsPrimitiveRoot.pow_eq_one`, `geom_sum_eq`, `pow_mul`, `mul_comm`, `one_pow`, `sub_self` and `zero_div` (examples: algorithm-phase-estimation) -/
theorem textbook_phase_estimation {K : Type*} [Field K] {ζ : K} {N m : ℕ} (hζ : IsPrimitiveRoot ζ N) (hm : ¬ N ∣ m) : ∑ j ∈ Finset.range N, (ζ ^ m) ^ j = 0 := by
  have h1 : ζ ^ m ≠ 1 := fun h => hm (hζ.dvd_of_pow_eq_one m h)
  rw [geom_sum_eq h1, ← pow_mul, mul_comm, pow_mul, hζ.pow_eq_one, one_pow, sub_self, zero_div]
