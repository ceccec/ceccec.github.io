import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.conj

namespace Teleportation

/-- Each of Alice's four outcomes occurs with probability 1/4: its amplitude is 1/2 (the norms √2 of the Bell state and of the pair
cancel) and Bob's state for it keeps the norm of the sent qubit. The proof uses, from Mathlib and Lean:
`Fin.sum_univ_two`, `Finset.sum_congr`, `Fintype.complete`, `Matrix.cons_val'`, `Matrix.cons_val_fin_one`, `map_neg`, `neg_neg`,
`neg_mul`, `mul_neg`, `one_div`, `inv_eq_zero._simp_1`, `mul_eq_left₀._simp_1`, `OfNat.ofNat_ne_zero._simp_1`, `Nat.cast_zero`,
`Nat.cast_one`, `RingHom.instRingHomClass`, `RingHomClass.toAddMonoidHomClass`, `Field.isDomain`, `IsDomain.toIsCancelMulZero`,
`IsCancelMulZero.toIsLeftCancelMulZero`, `AddRightCancelSemigroup.toIsRightCancelAdd`, `Complex.instCharZero`,
`instNeZeroNatHAdd_1`, `Nat.instAtLeastTwoHAddOfNat`, `Nat.instNeZeroSucc`, `Nat.le_refl`, `Nat.le_of_lt`, `noConfusion_of_Nat`,
`not_false_eq_true`, `of_eq_true`, `eq_of_heq`, `congr`, `congrArg`, `congrFun'`, `funext`, `Eq.symm`, `Eq.trans`,
`Mathlib.Tactic.LinearCombination.eq_of_eq`, `Mathlib.Tactic.LinearCombination.eq_rearrange`, `Mathlib.Tactic.Ring.of_eq`,
`Mathlib.Tactic.Ring.cast_zero`, `Mathlib.Tactic.Ring.cast_pos`, `Mathlib.Tactic.Ring.Common.add_congr`,
`Mathlib.Tactic.Ring.Common.sub_congr`, `Mathlib.Tactic.Ring.Common.mul_congr`, `Mathlib.Tactic.Ring.Common.sub_pf`,
`Mathlib.Tactic.Ring.Common.atom_pf`, `Mathlib.Tactic.Ring.Common.mul_pf_left`, `Mathlib.Tactic.Ring.Common.mul_pf_right`,
`Mathlib.Tactic.Ring.Common.mul_add`, `Mathlib.Tactic.Ring.Common.add_mul`, `Mathlib.Tactic.Ring.Common.mul_zero`,
`Mathlib.Tactic.Ring.Common.zero_mul`, `Mathlib.Tactic.Ring.Common.neg_zero`, `Mathlib.Tactic.Ring.Common.neg_mul`,
`Mathlib.Tactic.Ring.Common.neg_add`, `Mathlib.Tactic.Ring.Common.add_pf_add_gt`, `Mathlib.Tactic.Ring.Common.add_pf_add_lt`,
`Mathlib.Tactic.Ring.Common.add_pf_add_zero`, `Mathlib.Tactic.Ring.Common.add_pf_zero_add`,
`Mathlib.Tactic.Ring.Common.add_overlap_pf_zero`, `Mathlib.Tactic.Ring.Common.add_pf_add_overlap_zero`,
`Mathlib.Meta.NormNum.isNat_ofNat`, `Mathlib.Meta.NormNum.isNat_mul`, `Mathlib.Meta.NormNum.isInt_neg`,
`Mathlib.Meta.NormNum.isInt_add`, `Mathlib.Meta.NormNum.IsNat.of_raw`, `Mathlib.Meta.NormNum.IsNat.to_raw_eq`,
`Mathlib.Meta.NormNum.IsNat.to_isInt`, `Mathlib.Meta.NormNum.IsInt.of_raw`, `Mathlib.Meta.NormNum.IsInt.to_raw_eq` and
`Mathlib.Meta.NormNum.IsInt.to_isNat`. -/
theorem outcome_probability (a b : ℂ) (h : a * conj a + b * conj b = 1) (m : Fin 4) :
    (1 / 4 : ℂ) * ∑ k : Fin 2, (bob a b) m k * conj ((bob a b) m k) = 1 / 4 := by
  fin_cases m <;> simp [Fin.sum_univ_two] <;> linear_combination h

end Teleportation
