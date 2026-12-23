import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.HarmonicClosure.fold_never_grows

namespace Qpu.Harmonic

/-- A harmonic of 440 that fits in 64 bits folds to one that fits in them, by `Qpu.Harmonic.fold_never_grows` and
`Nat.lt_of_le_of_lt`. -/
theorem fold_within_64 (n : Nat) (h : n * 440 < 2 ^ 64) : n * 432 < 2 ^ 64 := Nat.lt_of_le_of_lt (fold_never_grows n) h

end Qpu.Harmonic
