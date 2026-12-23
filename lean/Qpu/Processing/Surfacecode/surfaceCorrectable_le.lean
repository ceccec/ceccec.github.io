import Qpu.General.Lattice.seed
import Qpu.Processing.Surfacecode.surfaceCorrectable

/-- The correctable count never exceeds the distance itself: an honest margin,
    for every d. -/
theorem surfaceCorrectable_le (d : Nat) : surfaceCorrectable d ≤ d :=
  Nat.le_trans (Nat.div_le_self _ _) (Nat.sub_le d seed)
