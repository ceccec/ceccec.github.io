import Qpu.General.MlDsa.omega

/-- the σ-involution decoder recovers by one reflection: σ_d(σ_d(x)) = d − (d − x) = x for every integer, and a repetition code of distance 2t + 1 corrects (2t + 1 − 1)/2 = t errors. From Mathlib's `sub_sub_cancel` (examples: ftqc-all) -/
theorem textbook_involution_decoder (d x : Int) (t : Nat) : d - (d - x) = x ∧ (2 * t + 1 - 1) / 2 = t :=
  ⟨sub_sub_cancel d x, by omega⟩
