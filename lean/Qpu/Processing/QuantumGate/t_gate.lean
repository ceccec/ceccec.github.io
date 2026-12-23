import Qpu.Processing.QuantumGate.HW
import Qpu.Processing.QuantumGate.SameW
import Qpu.Processing.QuantumGate.TW
import Qpu.Processing.QuantumGate.dagW
import Qpu.Processing.QuantumGate.idW
import Qpu.Processing.QuantumGate.mmW
import Qpu.Processing.QuantumGate.powW

namespace QuantumGate

/-- T is unitary, has order 8 (T⁸ = I and T⁴ ≠ I) and does not commute with Hadamard -/
theorem t_gate :
    SameW (mmW TW (dagW TW)) idW ∧ SameW (powW TW 8) idW ∧ ¬ SameW (powW TW 4) idW ∧ ¬ SameW (mmW HW TW) (mmW TW HW) := by
  decide

end QuantumGate
