import Qpu.General.Sha3.sha3Domain
import Qpu.General.Sha3.shakeDomain
import Qpu.General.Sha3.suffix
import Qpu.General.Sha3.suffixReversed

namespace Sha3

/-- SHAKE's domain is its own reflection and reads the same reversed; SHA-3's does not, and the two
readings of it differ by exactly one seed. -/
theorem shake_domain_is_its_own_reflection :
    suffixReversed shakeDomain = suffix shakeDomain
      ∧ suffixReversed sha3Domain ≠ suffix sha3Domain
      ∧ suffixReversed sha3Domain + _root_.seed = suffix sha3Domain := by decide

end Sha3
