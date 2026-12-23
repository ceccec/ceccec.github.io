import Qpu.General.Lattice.n

namespace Qpu.Verify.Hexbit

/-- Nibble 0..15 to the ASCII code of its lowercase hex character. -/
def hexCode (n : Nat) : Nat := if n < 10 then 48 + n else 87 + n


end Qpu.Verify.Hexbit
