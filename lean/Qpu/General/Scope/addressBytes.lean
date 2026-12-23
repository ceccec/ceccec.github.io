import Qpu.General.Lattice.seed
import Qpu.General.Scope.byteBits
import Qpu.General.Scope.registerFree


/-- The address in bytes: the free register at `byteBits` to the byte, rounded up. -/
def addressBytes : Nat := (registerFree + byteBits - seed) / byteBits
