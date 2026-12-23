import Qpu.General.Octave.highEdge
import Qpu.General.Octave.lowEdge
import Qpu.General.Octave.visible

namespace Octave

/-- The frequency the anchor reaches stands inside the visible band. -/
theorem anchor_inside_band : lowEdge ≤ visible 432 ∧ visible 432 ≤ highEdge := by decide +kernel

end Octave
