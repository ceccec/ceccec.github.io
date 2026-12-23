import Qpu.General.Lattice.n

namespace Iso

/-- ISO/IEC 19770: classifying `n` software assets across the four SWID tag types (primary, patch, corpus,
supplemental) spans `4 ^ n` assignments (`Fintype.card_fun`, `Fintype.card_fin`). -/
theorem swid_asset_tags (n : Nat) :
    Fintype.card (Fin n → Fin 4) = 4 ^ n := by
  simp only [Fintype.card_fun, Fintype.card_fin]

end Iso
