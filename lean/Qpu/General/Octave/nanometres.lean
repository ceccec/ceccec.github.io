import Qpu.General.Octave.c

namespace Octave

/-- A frequency read as a wavelength in nanometres: what c states for its period. -/
def nanometres (f : Nat) : Nat := c * 10 ^ 9 / f

end Octave
