import Qpu.General.PrimeCurve.e192
import Qpu.General.PrimeCurve.e224
import Qpu.General.PrimeCurve.e256
import Qpu.General.PrimeCurve.e96
import Qpu.General.Sha2

namespace PrimeCurve

/-- P-256's field prime, its generalised Mersenne form over the derived exponents. -/
def p256 : Nat := _root_.mint e256 - _root_.mint e224 + _root_.mint e192 + _root_.mint e96 - _root_.seed

end PrimeCurve
