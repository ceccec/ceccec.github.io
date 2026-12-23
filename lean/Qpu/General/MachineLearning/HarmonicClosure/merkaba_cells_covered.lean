import Qpu.General.Octave.c

namespace Qpu.Harmonic

/-- Every cell of the frame is the cell of a natural number, itself, so the frame leaves no cell uncovered, by
`Nat.mod_eq_of_lt`. -/
theorem merkaba_cells_covered (c : Nat) (h : c < 6 * 7) : c % (6 * 7) = c := Nat.mod_eq_of_lt h

end Qpu.Harmonic
