import Qpu.Processing.Verify.Uuid.fixedBits
import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- Exact 128-bit to 122-qubit folding fiber: the 128-bit UUID state space factors exactly as the 122-qubit free
register space times the `2 ^ 6 = 64` fixed ISO/IEC 9834-8 protocol states. Proved via `Nat.pow_add`. -/
theorem fold_128_to_122_fiber :
    2 ^ totalBits = 2 ^ (totalBits - fixedBits) * 2 ^ fixedBits :=
  (Nat.pow_add 2 (totalBits - fixedBits) fixedBits).symm

end Qpu.Verify.Uuid
