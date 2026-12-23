import Qpu.General.MlDsa.k

namespace MlKem

/-- The ciphertext of rank `k`, compressed to `du` and `dv` bits (§7.2). -/
def ctBytes (k du dv : Nat) : Nat := _root_.bits * (du * k + dv)
