import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit


/-- The register's free qubits: every handle's bits over the hexbit handles, less the version nibble and the two variant bits. -/
def registerFree : Nat := bits * hexbit - hexbit - coins
