import Qpu.General.MachineLearning.ZeroShotLearning.Attr

namespace Qpu.ZeroShot

/-- All attribute vectors of length `d`. -/
def allVecs : Nat → List Attr
  | 0 => [[]]
  | d + 1 => (allVecs d).map (true :: ·) ++ (allVecs d).map (false :: ·)






end Qpu.ZeroShot
