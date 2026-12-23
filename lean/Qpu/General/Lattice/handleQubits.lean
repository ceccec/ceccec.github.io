import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Mint.mint


/-- HANDLE: the qubits one public handle shows, its mint n nibbles each a hexbit. -/
def handleQubits : Nat := mint n * hexbit
