import Qpu.General.MachineLearning.ZeroShotLearning.code

/-- the converse of textbook_denier_identified, proved. From Mathlib's `tsub_add_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: legal-court-denier) -/
@[reflection] theorem textbook_denier_identified_converse (code : Nat) : (code - 400 + 400 = code) → (400 ≤ code) :=
  fun hc => tsub_add_cancel_iff_le.mp hc
