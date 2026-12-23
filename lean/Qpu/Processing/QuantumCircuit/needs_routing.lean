import Qpu.General.Lattice.hexbit
import Qpu.Processing.QuantumProcessor.coupled
import Qpu.Processing.QuantumProcessor.sites

namespace QuantumCircuit

/-- along a register row, bits 0 and 1 and bits 1 and 2 are coupled, bits 0 and 2 are not: the gate between them needs routing -/
theorem needs_routing :
    (0, 0) ∈ sites hexbit ∧ (0, 2) ∈ sites hexbit ∧
    coupled (0, 0) (0, 1) = true ∧ coupled (0, 1) (0, 2) = true ∧ coupled (0, 0) (0, 2) = false := by decide +kernel

end QuantumCircuit
