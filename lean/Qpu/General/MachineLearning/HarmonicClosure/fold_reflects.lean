import Qpu.General.Lattice.n

namespace Qpu.Harmonic

/-- That reflection sends each harmonic of 440 to the same harmonic of 432, by `Nat.mul_sub`. -/
theorem fold_reflects (n : Nat) : n * 432 = n * 872 - n * 440 := Nat.mul_sub n 872 440

end Qpu.Harmonic
