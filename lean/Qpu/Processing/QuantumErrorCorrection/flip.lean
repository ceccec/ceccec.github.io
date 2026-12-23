import Qpu.General.Sha3.w

namespace QuantumErrorCorrection

/-- flip bit `e` of the word (no flip when `e = 3`) -/
def flip (e w : Nat) : Nat := if e < 3 then w ^^^ 2 ^ e else w

end QuantumErrorCorrection
