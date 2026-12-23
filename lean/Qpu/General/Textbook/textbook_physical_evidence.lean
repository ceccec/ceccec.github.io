
/-- a device counts as measured only when identified and read: a meet is the top only when both are, identified ⊓ read = ⊤ gives identified = ⊤ and read = ⊤ (Bool's `&&` a case). From Mathlib's `inf_eq_top_iff` (examples: validate-physical-measured, validate-physical-unmeasured, verify-evidence, verify-evidence-crypto) -/
theorem textbook_physical_evidence {α : Type} [Lattice α] [OrderTop α] (identified read : α) (h : identified ⊓ read = ⊤) :
  identified = ⊤ ∧ read = ⊤ := inf_eq_top_iff.mp h
