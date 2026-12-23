
namespace Iso

/-- ISO 690:2021: the four core bibliographic citation elements (identifier, creator, title, date) span `2 ^ 4` presence
states. Proved with Mathlib's `Fintype.card_fun`, `Fintype.card_bool` and `Fintype.card_fin`. -/
theorem citation_elements_states :
    Fintype.card (Fin 4 → Bool) = 2 ^ 4 := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]

end Iso
