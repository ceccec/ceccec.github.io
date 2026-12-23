import Qpu.General.MlDsa.k

/-- a superposition at index k carries 2k witnesses, and a ±1 move in k is ±2 in the span: 2(k + 1) = 2k + 2 and 2(k − 1) = 2k − 2 (from 14 = 2 · 7 to 12 and 16; from 110 to 108 and 112). From Mathlib's `mul_add_one` and `Distrib.leftDistribClass` (examples: verify-witness-move) -/
theorem textbook_witness_clock_move (k : Nat) : 2 * (k + 1) = 2 * k + 2 ∧ 2 * (k - 1) = 2 * k - 2 :=
  ⟨mul_add_one 2 k, Nat.mul_sub_one 2 k⟩
