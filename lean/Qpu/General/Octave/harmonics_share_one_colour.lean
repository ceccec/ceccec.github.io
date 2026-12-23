import Qpu.General.Octave.visible

namespace Octave

/-- Every harmonic reaches the same visible frequency: doubling is octave equivalence. -/
theorem harmonics_share_one_colour :
    harmonics.all (fun f => visible f == visible 432) = true := by decide +kernel

end Octave
