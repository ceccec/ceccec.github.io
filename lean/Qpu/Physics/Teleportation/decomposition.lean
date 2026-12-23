import Qpu.General.MlDsa.k
import Qpu.General.Sha3.b
import Qpu.Physics.HilbertSpace.i
import Qpu.Physics.QuantumEntanglement.bell

namespace Teleportation

/-- The teleportation identity: the sent qubit a|0⟩ + b|1⟩ beside the shared pair Φ⁺ (Alice's half j, Bob's half k) is one half
the sum, over Alice's four Bell outcomes, of that Bell state times Bob's state for it. The proof uses, from Mathlib and Lean:
`add_neg_cancel`, `add_zero`, `zero_add`, `one_mul`, `mul_one`, `neg_neg`, `neg_mul`, `mul_neg`, `neg_zero`, `one_div`,
`MulZeroClass.zero_mul`, `MulZeroClass.mul_zero`, `Finset.sum_congr`, `Fin.sum_univ_four`, `Fintype.complete`, `Matrix.cons_val'`,
`Matrix.cons_val_fin_one`, `Fin.zero_eq_one_iff._simp_1`, `Fin.one_eq_zero_iff._simp_1`, `OfNat.ofNat_ne_one._simp_1`,
`ite_cond_eq_true`, `ite_cond_eq_false`, `instNeZeroNatHAdd_1`, `Nat.instAtLeastTwoHAddOfNat`, `Nat.instNeZeroSucc`,
`Nat.instCharZero`, `Complex.instCharZero`, `Nat.le_refl`, `Nat.le_of_lt`, `noConfusion_of_Nat`, `eq_self`, `of_eq_true`,
`eq_of_heq`, `congr`, `congrArg`, `congrFun`, `congrFun'`, `funext`, `Eq.symm`, `Eq.trans`, `Mathlib.Tactic.Ring.of_eq`,
`Mathlib.Tactic.Ring.cast_pos`, `Mathlib.Tactic.Ring.Common.add_congr`, `Mathlib.Tactic.Ring.Common.mul_congr`,
`Mathlib.Tactic.Ring.Common.inv_congr`, `Mathlib.Tactic.Ring.Common.inv_single`, `Mathlib.Tactic.Ring.Common.atom_pf`,
`Mathlib.Tactic.Ring.Common.mul_pf_right`, `Mathlib.Tactic.Ring.Common.mul_add`, `Mathlib.Tactic.Ring.Common.add_mul`,
`Mathlib.Tactic.Ring.Common.mul_zero`, `Mathlib.Tactic.Ring.Common.zero_mul`, `Mathlib.Tactic.Ring.Common.add_overlap_pf`,
`Mathlib.Tactic.Ring.Common.add_pf_add_overlap`, `Mathlib.Tactic.Ring.Common.add_pf_add_zero`,
`Mathlib.Tactic.Ring.Common.add_pf_zero_add`, `Mathlib.Meta.NormNum.isNat_add`, `Mathlib.Meta.NormNum.isNat_ofNat`,
`Mathlib.Meta.NormNum.isNNRat_mul`, `Mathlib.Meta.NormNum.isNNRat_inv_pos`, `Mathlib.Meta.NormNum.instAtLeastTwo`,
`Mathlib.Meta.NormNum.IsNat.of_raw`, `Mathlib.Meta.NormNum.IsNat.to_raw_eq`, `Mathlib.Meta.NormNum.IsNat.to_isNNRat`,
`Mathlib.Meta.NormNum.IsNNRat.of_raw`, `Mathlib.Meta.NormNum.IsNNRat.den_nz`, `Mathlib.Meta.NormNum.IsNNRat.to_isNat` and
`Mathlib.Meta.NormNum.IsNNRat.to_raw_eq`. -/
theorem decomposition (a b : ℂ) (i j k : Fin 2) :
    ![a, b] i * (if j = k then 1 else 0) = (1 / 2 : ℂ) * ∑ m : Fin 4, bell m i j * (bob a b) m k := by
  fin_cases i <;> fin_cases j <;> fin_cases k <;> simp [Fin.sum_univ_four] <;> ring

end Teleportation
