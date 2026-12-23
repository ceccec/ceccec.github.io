import Qpu.Processing.Verify.Correct.minDistance

namespace Qpu.Verify.Correct

/-- steaneH has distance 3: every nonzero vector of weight below 3 fails its
    checks, and one of weight 3 passes. The 3 that the corrections rest on is
    decided from the matrix, not typed beside it. -/
theorem steane_min_distance_three : minDistance = 3 := by decide

end Qpu.Verify.Correct
