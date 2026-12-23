import Qpu.General.Lattice.n

namespace Qpu.Harmonic

/-- The unfold gives the two back to each 110, by `Nat.mul_add`. -/
theorem unfold_harmonic (n : Nat) : n * 440 = n * 432 + n * (4 * 2) := Nat.mul_add n 432 (4 * 2)

end Qpu.Harmonic
