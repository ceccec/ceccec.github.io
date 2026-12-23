import Qpu.General.MlDsa.k

/-- each scale of handles holds 16 times the handles of the scale before and 4 more qubits, and k scales hold 16ᵏ = 2^(4k) handles (8 scales reach 2³²). From Mathlib's `pow_succ'`, `mul_add_one`, `pow_mul` and `Distrib.leftDistribClass` (examples: algorithm-handle-capacity) -/
theorem textbook_handle_scales (k : ℕ) : 16 ^ (k + 1) = 16 * 16 ^ k ∧ 4 * (k + 1) = 4 * k + 4 ∧ (2 ^ 4) ^ k = 2 ^ (4 * k) :=
  ⟨pow_succ' 16 k, mul_add_one 4 k, (pow_mul 2 4 k).symm⟩
