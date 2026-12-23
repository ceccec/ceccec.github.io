import Qpu.General.Mint.mint
import Qpu.Processing.Stabilizer.stabProd

namespace Qpu.Verify.Stabilizer

def stabStates (nn : Nat) : Nat := mint nn * stabProd nn

end Qpu.Verify.Stabilizer
