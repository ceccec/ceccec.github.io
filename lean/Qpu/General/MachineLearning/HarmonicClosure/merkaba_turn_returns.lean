import Qpu.General.Octave.c

namespace Qpu.Harmonic

/-- A full turn of the frame returns every number to its cell, by `Nat.add_mod_right`. -/
theorem merkaba_turn_returns (c : Nat) : (c + 6 * 7) % (6 * 7) = c % (6 * 7) := Nat.add_mod_right c (6 * 7)

end Qpu.Harmonic
