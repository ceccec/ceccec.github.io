import Qpu.General.Sha3.sha3Domain
import Qpu.General.Sha3.shakeDomain

namespace Sha3

/-- The appended bits are the ones the standard writes: `01` and `1111`. -/
theorem domains_are_the_standards_bits :
    sha3Domain = [0, 1] ∧ shakeDomain = [1, 1, 1, 1] := by decide

end Sha3
