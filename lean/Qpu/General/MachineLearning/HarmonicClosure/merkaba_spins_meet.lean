import Qpu.General.Octave.c

namespace Qpu.Harmonic

/-- A cell and the cell the counter spin sends it to complete the frame, by `Nat.add_sub_of_le`. -/
theorem merkaba_spins_meet (c : Nat) (h : c ≤ 6 * 7) : c + (6 * 7 - c) = 6 * 7 := Nat.add_sub_of_le h

end Qpu.Harmonic
