import Qpu.General.Sha3.capacity
import Qpu.General.Sha3.rate
import Qpu.General.Sha3.sha3Domain
import Qpu.General.Sha3.shakeDomain
import Qpu.General.Sha3.suffix

namespace Sha3

/-- SHA-3 and SHAKE are one sponge separated by the domain alone: the suffixes differ, the rates stay
the width less twice the strength, and SHAKE appends a coin's worth of bits more (§6.1, §6.2). -/
theorem shake_differs_from_sha3_only_by_domain :
    suffix sha3Domain ≠ suffix shakeDomain
      ∧ rate 256 = rate 384 + capacity 384 - capacity 256
      ∧ shakeDomain.length = sha3Domain.length + _root_.coins := by decide

end Sha3
