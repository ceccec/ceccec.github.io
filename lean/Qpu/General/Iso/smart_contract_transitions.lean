
namespace Iso

/-- ISO/TR 23455:2019: deterministic smart-contract transitions `(Fin s × Fin a) → Fin s` span `s ^ (s * a)`
functions (`Fintype.card_fun`, `Fintype.card_prod`, `Fintype.card_fin`). -/
theorem smart_contract_transitions (s a : Nat) :
    Fintype.card (Fin s × Fin a → Fin s) = s ^ (s * a) := by
  simp only [Fintype.card_fun, Fintype.card_prod, Fintype.card_fin]

end Iso
