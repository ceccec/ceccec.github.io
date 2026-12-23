import Qpu.General.PrimeCurve.e224
import Qpu.General.PrimeCurve.e96

namespace PrimeCurve

/-- P-224's field prime, its generalised Mersenne form over the derived exponents. -/
def p224 : Nat := _root_.mint e224 - _root_.mint e96 + _root_.seed

end PrimeCurve
