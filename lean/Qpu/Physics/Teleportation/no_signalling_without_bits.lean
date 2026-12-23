import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumGate.conj

namespace Teleportation

/-- No signalling in teleportation: averaged over Alice's four outcomes, each of probability 1/4, Bob's density matrix is I/2 for
every normalised qubit a|0⟩ + b|1⟩, so before the two classical bits arrive Bob holds nothing of it. The proof uses, from Mathlib
and Lean: `Matrix.ext`, `Fin.sum_univ_four`, `Fintype.complete`, `Finset.sum_congr`, `Matrix.one_apply_eq`, `Matrix.one_apply_ne`,
`Matrix.cons_val_fin_one`, `star_neg`, `neg_neg`, `neg_mul`, `mul_neg`, `mul_one`, `one_div`, `zero_add`, `add_neg_cancel`,
`add_neg_cancel_comm`, `MulZeroClass.mul_zero`, `Nat.cast_zero`, `Nat.cast_one`, `Nat.le_refl`, `Nat.le_of_lt`,
`Nat.instAtLeastTwoHAddOfNat`, `Nat.instNeZeroSucc`, `Nat.instCharZero`, `Complex.instCharZero`, `instNeZeroNatHAdd_1`,
`noConfusion_of_Nat`, `AddRightCancelSemigroup.toIsRightCancelAdd`, `Fin.zero_eq_one_iff._simp_1`, `Fin.one_eq_zero_iff._simp_1`,
`OfNat.ofNat_ne_one._simp_1`, `not_false_eq_true`, `eq_self`, `of_eq_true`, `eq_of_heq`, `congr`, `congrArg`, `congrFun'`,
`Eq.symm`, `Eq.trans`, `Mathlib.Tactic.LinearCombination.eq_of_eq`, `Mathlib.Tactic.LinearCombination.eq_rearrange`,
`Mathlib.Tactic.LinearCombination.mul_const_eq`, `Mathlib.Tactic.Ring.of_eq`, `Mathlib.Tactic.Ring.cast_zero`,
`Mathlib.Tactic.Ring.cast_pos`, `Mathlib.Tactic.Ring.Common.add_congr`, `Mathlib.Tactic.Ring.Common.sub_congr`,
`Mathlib.Tactic.Ring.Common.mul_congr`, `Mathlib.Tactic.Ring.Common.div_congr`, `Mathlib.Tactic.Ring.Common.inv_congr`,
`Mathlib.Tactic.Ring.Common.inv_single`, `Mathlib.Tactic.Ring.Common.div_pf`, `Mathlib.Tactic.Ring.Common.sub_pf`,
`Mathlib.Tactic.Ring.Common.atom_pf`, `Mathlib.Tactic.Ring.Common.mul_pf_left`, `Mathlib.Tactic.Ring.Common.mul_pf_right`,
`Mathlib.Tactic.Ring.Common.mul_add`, `Mathlib.Tactic.Ring.Common.add_mul`, `Mathlib.Tactic.Ring.Common.mul_zero`,
`Mathlib.Tactic.Ring.Common.zero_mul`, `Mathlib.Tactic.Ring.Common.neg_zero`, `Mathlib.Tactic.Ring.Common.neg_mul`,
`Mathlib.Tactic.Ring.Common.neg_add`, `Mathlib.Tactic.Ring.Common.add_pf_add_overlap`,
`Mathlib.Tactic.Ring.Common.add_pf_add_overlap_zero`, `Mathlib.Tactic.Ring.Common.add_pf_add_gt`,
`Mathlib.Tactic.Ring.Common.add_pf_add_lt`, `Mathlib.Tactic.Ring.Common.add_pf_add_zero`,
`Mathlib.Tactic.Ring.Common.add_pf_zero_add`, `Mathlib.Tactic.Ring.Common.add_overlap_pf`,
`Mathlib.Tactic.Ring.Common.add_overlap_pf_zero`, `Mathlib.Meta.NormNum.isNat_add`, `Mathlib.Meta.NormNum.isNat_mul`,
`Mathlib.Meta.NormNum.isNat_ofNat`, `Mathlib.Meta.NormNum.isRat_add`, `Mathlib.Meta.NormNum.isRat_neg`,
`Mathlib.Meta.NormNum.isNNRat_mul`, `Mathlib.Meta.NormNum.isNNRat_inv_pos`, `Mathlib.Meta.NormNum.instAtLeastTwo`,
`Mathlib.Meta.NormNum.IsNat.of_raw`, `Mathlib.Meta.NormNum.IsNat.to_raw_eq`, `Mathlib.Meta.NormNum.IsNat.to_isNNRat`,
`Mathlib.Meta.NormNum.IsInt.to_isNat`, `Mathlib.Meta.NormNum.IsRat.of_raw`, `Mathlib.Meta.NormNum.IsRat.to_raw_eq`,
`Mathlib.Meta.NormNum.IsRat.to_isInt`, `Mathlib.Meta.NormNum.IsRat.den_nz`, `Mathlib.Meta.NormNum.IsNNRat.of_raw`,
`Mathlib.Meta.NormNum.IsNNRat.to_raw_eq`, `Mathlib.Meta.NormNum.IsNNRat.to_isRat`, `Mathlib.Meta.NormNum.IsNNRat.den_nz`, `funext` and `Matrix.cons_val'`. -/
theorem no_signalling_without_bits (a b : ℂ) (h : a * conj a + b * conj b = 1) :
    (1 / 4 : ℂ) • ∑ k : Fin 4, vecMulVec ((bob a b) k) (star ((bob a b) k)) = (1 / 2 : ℂ) • (1 : Matrix (Fin 2) (Fin 2) ℂ) := by
  ext i j
  fin_cases i <;> fin_cases j <;>
    simp only [Fin.sum_univ_four, Matrix.smul_apply, Matrix.add_apply, vecMulVec_apply] <;>
    simp <;>
    linear_combination (1 / 2 : ℂ) * h

end Teleportation
