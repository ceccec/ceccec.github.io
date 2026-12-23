
namespace Iso

/-- ISO 22739:2024: a 256-bit distributed-ledger cryptographic digest spans `2 ^ 256` states (`Fintype.card_fun`,
`Fintype.card_bool`, `Fintype.card_fin`). -/
theorem dlt_digest_space :
    Fintype.card (Fin 256 → Bool) = 2 ^ 256 := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]

end Iso
