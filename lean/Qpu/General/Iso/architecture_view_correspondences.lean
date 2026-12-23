import Qpu.General.Octave.c

namespace Iso

/-- ISO/IEC/IEEE 42010:2022: architecture descriptions pairing `v` viewpoints, `m` views and `c` stakeholder
concerns span `v * m * c` correspondences (`Fintype.card_prod`, `Fintype.card_fin`). -/
theorem architecture_view_correspondences (v m c : Nat) :
    Fintype.card ((Fin v × Fin m) × Fin c) = v * m * c := by
  simp only [Fintype.card_prod, Fintype.card_fin]

end Iso
