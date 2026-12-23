
namespace Iso

/-- ISO 27729:2012 (ISNI / ORCID): the 16-digit identifier space holds `10 ^ 16` base strings, and the author's ORCID
`0009-0000-7312-9778` satisfies the ISO/IEC 7064 Mod 11-2 check digit `(12 - total % 11) % 11 = 8`. Proved with Mathlib's
`Fintype.card_fun` and `Fintype.card_fin`. -/
theorem isni_orcid_space_and_check :
    Fintype.card (Fin 16 → Fin 10) = 10 ^ 16 ∧
      (12 - ([0, 0, 0, 9, 0, 0, 0, 0, 7, 3, 1, 2, 9, 7, 7].foldl (fun acc d => (acc + d) * 2) 0) % 11) % 11 = 8 := by
  refine ⟨?_, rfl⟩
  simp only [Fintype.card_fun, Fintype.card_fin]

end Iso
