import Qpu.Processing.Verify.Correct.checkRow

namespace Qpu.Verify.Correct

/-- Three-bit syndrome of a 7-bit error vector. -/
def syndrome (err : List Bool) : List Bool := steaneH.map (checkRow · err)


end Qpu.Verify.Correct
