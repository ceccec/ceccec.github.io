import Mathlib.Data.Fintype.BigOperators
import Qpu.General.Lattice.hexbit

namespace Qpu.Verify.Uuid

/-- Total handle width: the `Qubit.digits` of one address, `hexbit` qubits each. -/
def totalBits : Nat := Qubit.digits * hexbit

end Qpu.Verify.Uuid
