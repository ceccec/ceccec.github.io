import Qpu.General.Octave.octaves

namespace Octave

/-- The frequency a tone reaches by those doublings. -/
def visible (f : Nat) : Nat := f * 2 ^ octaves f 64

end Octave
