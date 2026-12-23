
namespace Iso

/-- ISO/IEC 5230:2020 (OpenChain): the six specification requirements evaluated over three compliance verdicts
(conforming, non-conforming, not-applicable) span `3 ^ 6` audit states. Proved with Mathlib's `Fintype.card_fun` and
`Fintype.card_fin`. -/
theorem openchain_audit_conserved :
    Fintype.card (Fin 6 → Fin 3) = 3 ^ 6 := by
  simp only [Fintype.card_fun, Fintype.card_fin]

end Iso
