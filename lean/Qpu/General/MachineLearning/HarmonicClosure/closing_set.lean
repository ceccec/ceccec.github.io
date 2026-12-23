import Qpu.General.MachineLearning.HarmonicClosure.Involute

namespace Qpu.Harmonic

theorem closing_set : (List.range 107).filter (fun t => Involute t == 100) =
    [23, 24, 25, 26, 27, 28, 53, 54, 55, 56, 57, 58, 83, 84, 85, 86, 87, 88] := by decide

end Qpu.Harmonic
