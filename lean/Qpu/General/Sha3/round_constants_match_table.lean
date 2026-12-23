import Qpu.General.Sha3.roundConstant

namespace Sha3

/-- The derived round constants are the ones Table 2 of the standard publishes. -/
theorem round_constants_match_table :
    roundConstant 0 = 0x0000000000000001 ∧ roundConstant 1 = 0x0000000000008082
      ∧ roundConstant 2 = 0x800000000000808A ∧ roundConstant 3 = 0x8000000080008000
      ∧ roundConstant 4 = 0x000000000000808B ∧ roundConstant 5 = 0x0000000080000001 := by
  decide +kernel

end Sha3
