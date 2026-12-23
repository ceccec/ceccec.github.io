import Qpu.Processing.Verify.Hexbit.unhexCode

namespace Qpu.Verify.Hexbit

/-- Control: the ASCII code of 'g' (103) does not decode to a nibble. -/
theorem non_hex_is_rejected : unhexCode 103 = 256 := by decide

end Qpu.Verify.Hexbit
