import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b

namespace Teleportation

/-- With the two bits Bob recovers the qubit exactly: for every outcome his correction turns his state into a|0⟩ + b|1⟩. The
proof uses, from Mathlib and Lean: `Matrix.cons_mul`, `Matrix.vecMul_cons`, `Matrix.empty_mul`, `Matrix.neg_cons`, `Matrix.neg_empty`,
`Matrix.tail_cons`, `Matrix.cons_val'`, `Matrix.cons_val_fin_one`, `Matrix.one_apply_eq`, `Matrix.one_apply_ne`, `Fin.sum_univ_two`,
`Finset.sum_congr`, `Fintype.complete`, `Equiv.symm_apply_apply`, `neg_smul`, `one_smul`, `zero_smul`, `neg_neg`, `neg_mul`,
`mul_neg`, `neg_zero`, `one_mul`, `zero_add`, `add_zero`, `MulZeroClass.zero_mul`, `Fin.zero_eq_one_iff._simp_1`,
`Fin.one_eq_zero_iff._simp_1`, `OfNat.ofNat_ne_one._simp_1`, `instNeZeroNatHAdd_1`, `Nat.instAtLeastTwoHAddOfNat`,
`Nat.instNeZeroSucc`, `Nat.instCharZero`, `Nat.le_refl`, `Nat.le_of_lt`, `noConfusion_of_Nat`, `not_false_eq_true`, `eq_self`,
`of_eq_true`, `eq_of_heq`, `congr`, `congrArg`, `congrFun'`, `funext` and `Eq.trans`. -/
theorem recovery (a b : ℂ) (m : Fin 4) : correction m *ᵥ (bob a b) m = ![a, b] := by
  fin_cases m <;> ext k <;> fin_cases k <;> simp [mulVec, dotProduct, Fin.sum_univ_two]

end Teleportation
