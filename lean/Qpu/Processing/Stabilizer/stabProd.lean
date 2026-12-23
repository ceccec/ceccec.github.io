import Qpu.General.Mint.mint
import Qpu.General.MlDsa.k

namespace Qpu.Verify.Stabilizer

def stabProd : Nat → Nat | 0 => 1 | k + 1 => (mint (k + 1) + 1) * stabProd k

end Qpu.Verify.Stabilizer
