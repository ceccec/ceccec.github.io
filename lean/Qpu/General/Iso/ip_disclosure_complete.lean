
namespace Iso

/-- ISO 56005:2020 (Intellectual property management & invention disclosure): partitioning `claimed + open_` disclosed
items factors their binary verification space into the product of the claimed and open spaces. Proved with Mathlib's
`Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin` and `Nat.pow_add`. -/
theorem ip_disclosure_complete (claimed open_ : Nat) :
    Fintype.card (Fin (claimed + open_) → Bool) =
      Fintype.card (Fin claimed → Bool) * Fintype.card (Fin open_ → Bool) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]
  exact Nat.pow_add 2 claimed open_

end Iso
