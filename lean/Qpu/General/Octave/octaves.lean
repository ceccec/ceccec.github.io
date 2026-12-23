import Qpu.General.Octave.lowEdge

namespace Octave

/-- The doublings a tone of `f` hertz takes to reach the visible band, searched to `fuel`. -/
def octaves (f : Nat) : Nat → Nat
  | 0 => 0
  | fuel + 1 => if lowEdge ≤ f then 0 else 1 + octaves (f * 2) fuel

end Octave
