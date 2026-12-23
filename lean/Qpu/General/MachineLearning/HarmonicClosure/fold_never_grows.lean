import Qpu.General.Lattice.n

namespace Qpu.Harmonic

/-- The folded harmonic never exceeds the harmonic it starts from, by `Nat.mul_le_mul_left` and `Nat.sub_le`. -/
theorem fold_never_grows (n : Nat) : n * 432 ≤ n * 440 := Nat.mul_le_mul_left n (Nat.sub_le 440 (4 * 2))

end Qpu.Harmonic
