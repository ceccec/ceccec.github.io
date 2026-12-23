import Qpu.General.Lattice.hexbit
import Qpu.Processing.Verify.Uuid.fixedBits
import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- The free qubits are the ones the device holds: `Qubit.effective` at `hexbit` width. That module proves
    `effective w = digits * w - w - gateway` for any width; this file instantiates it and restates nothing. -/
theorem free_is_the_held_qubits : totalBits - fixedBits = Qubit.effective hexbit := by decide

end Qpu.Verify.Uuid
