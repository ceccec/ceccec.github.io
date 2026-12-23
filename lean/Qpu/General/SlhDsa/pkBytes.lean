import Qpu.General.Lattice.n
import Qpu.General.Xmss.pkBytes

namespace SlhDsa

/-- A public key: the hypertree root beside the public seed (§9.1). -/
def pkBytes (n : Nat) : Nat := 2 * n
