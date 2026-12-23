import Qpu.Processing.Verify.Hexbit.unhexCode

namespace Qpu.Verify.Hexbit

/-- Control: the ASCII code of ':' (58) sits in the gap between digits and
    letters and is likewise rejected. -/
theorem gap_is_rejected : unhexCode 58 = 256 := by decide

end Qpu.Verify.Hexbit
