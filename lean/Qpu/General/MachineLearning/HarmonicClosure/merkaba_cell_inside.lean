import Qpu.General.Lattice.n

namespace Qpu.Harmonic

/-- The cell of every natural number is inside the frame, by `Nat.mod_lt`, `Nat.mul_pos` and `Nat.succ_pos`. -/
theorem merkaba_cell_inside (n : Nat) : n % (6 * 7) < 6 * 7 := Nat.mod_lt n (Nat.mul_pos (Nat.succ_pos 5) (Nat.succ_pos 6))

end Qpu.Harmonic
