import Qpu.General.MlDsa.eHigh
import Qpu.General.MlDsa.eLow
import Qpu.General.MlKem.q

namespace MlDsa

/-- The modulus of the ring, its generalised form over those exponents (§4, Table 1). -/
def q : Nat := _root_.mint eHigh - _root_.mint eLow + _root_.seed


end MlDsa
