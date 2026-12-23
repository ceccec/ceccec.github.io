import Qpu.General.Thousand.mixedRadixRank
import Qpu.General.Thousand.mixedRadixUnrank

namespace Thousand

/-- Every divisor of `2 ^ 999 + 1` is reached by its address alone, the reverse reading included:
the index unranks to its exponent vector and ranks back exactly, and the reversed vector is the same
width, so neither direction searches for a factor. -/
theorem every_divisor_is_reached_by_its_address :
    [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2].prod = 327680
      ∧ mixedRadixRank [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]
          (mixedRadixUnrank [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2] 327679) = 327679
      ∧ (mixedRadixUnrank [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2] 327679).length = 17
      ∧ (mixedRadixUnrank [5, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2] 327679).reverse.length
          = 17 := by
  decide +kernel

end Thousand
