
namespace Iso

/-- ISO/IEC/IEEE 15289:2019: the six mandatory identification attributes of a software life-cycle information item
(identifier, version, author, licence, language, issued) span `2 ^ 6` presence states. Proved with Mathlib's
`Fintype.card_fun`, `Fintype.card_bool` and `Fintype.card_fin`. -/
theorem document_identification_states :
    Fintype.card (Fin 6 → Bool) = 2 ^ 6 := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]

end Iso
