import Qpu.General.Lattice.n

namespace Qpu.Harmonic

/-- Every harmonic of 440 less two from each of its four 110s is the same harmonic of 432, by `Nat.mul_sub`. -/
theorem fold_harmonic (n : Nat) : n * 432 = n * 440 - n * (4 * 2) := Nat.mul_sub n 440 (4 * 2)

end Qpu.Harmonic
