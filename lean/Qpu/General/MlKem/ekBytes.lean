import Qpu.General.MlDsa.k
import Qpu.General.MlKem.polyBytes

namespace MlKem

/-- The encapsulation key of rank `k`: its `k` polynomials beside the register's seed bytes (§7.1). -/
def ekBytes (k : Nat) : Nat := polyBytes * k + _root_.bits
