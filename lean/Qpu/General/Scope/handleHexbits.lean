import Qpu.General.AesGcm
import Qpu.General.Lattice.hexbit


/-- The hexbits a handle carries: its bits over the hexbit. -/
def handleHexbits : Nat := bits / hexbit
