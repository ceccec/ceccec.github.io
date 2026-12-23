import Qpu.General.Octave.nanometres
import Qpu.General.Octave.octaves
import Qpu.General.Octave.terahertz
import Qpu.General.Octave.visible

namespace Octave

/-- The anchor 432 Hz reaches the visible band in forty doublings, at 475 THz and 631 nm. -/
theorem anchor_octave_bridge :
    octaves 432 64 = 40 ∧ terahertz (visible 432) = 475 ∧ nanometres (visible 432) = 631 := by
  decide +kernel

end Octave
