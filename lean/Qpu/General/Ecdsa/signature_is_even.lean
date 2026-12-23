import Qpu.General.Ed448.signatureBytes
import Qpu.General.Sha3.b

namespace Ecdsa

/-- Every admitted curve gives an even signature, the two integers it pairs. -/
theorem signature_is_even : curveBits.all (fun b => signatureBytes b % 2 == 0) = true := by decide

end Ecdsa
