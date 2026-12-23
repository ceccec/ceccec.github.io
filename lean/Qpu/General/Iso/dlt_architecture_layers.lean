import Qpu.General.Lattice.n

namespace Iso

/-- ISO 23257:2022: the four DLT reference-architecture layers over `n` node states span `n ^ 4` configurations
(`Fintype.card_fun`, `Fintype.card_fin`). -/
theorem dlt_architecture_layers (n : Nat) :
    Fintype.card (Fin 4 → Fin n) = n ^ 4 := by
  simp only [Fintype.card_fun, Fintype.card_fin]

end Iso
