import Qpu.General.MachineLearning.HarmonicClosure.Involute

namespace Qpu.Harmonic

/-- Of the inputs below 107, exactly eighteen close: 23..28, 53..58 and 83..88. -/
theorem closing_count : ((List.range 107).filter (fun t => Involute t == 100)).length = 18 := by decide

end Qpu.Harmonic
