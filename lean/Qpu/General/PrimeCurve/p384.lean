import Qpu.General.PrimeCurve.e128
import Qpu.General.PrimeCurve.e32
import Qpu.General.PrimeCurve.e384
import Qpu.General.PrimeCurve.e96

namespace PrimeCurve

/-- P-384's field prime, its generalised Mersenne form over the derived exponents. -/
def p384 : Nat := _root_.mint e384 - _root_.mint e128 - _root_.mint e96 + _root_.mint e32 - _root_.seed

end PrimeCurve
