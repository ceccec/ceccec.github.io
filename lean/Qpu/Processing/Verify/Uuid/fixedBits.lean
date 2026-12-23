import Mathlib.Data.Fintype.BigOperators
import Qpu.Processing.Verify.Uuid.variantBits
import Qpu.Processing.Verify.Uuid.versionBits

namespace Qpu.Verify.Uuid

/-- Protocol-fixed bits: the version field and the variant field. -/
def fixedBits : Nat := versionBits + variantBits

end Qpu.Verify.Uuid
