import Qpu.General.MlDsa.k
import Qpu.General.Thousand.mixedRadixRank
import Qpu.General.Thousand.mixedRadixUnrank

namespace Thousand

/-- Under Lean's total division by zero, a zero radix head maps any catalog gap index `k` cleanly
    with no singularity: `k % 0 = k`, `k / 0 = 0`, and `mixedRadixRank` recovers `k` exactly. -/
theorem mixedRadixUnrank_zero_radix (rs : List Nat) (k : Nat) :
    mixedRadixUnrank (0 :: rs) k = k :: mixedRadixUnrank rs 0 ∧
    mixedRadixRank (0 :: rs) (k :: mixedRadixUnrank rs 0) = k := by
  simp [mixedRadixUnrank, mixedRadixRank]

end Thousand
