import Qpu.Physics.Operator
import Qpu.Processing.QuantumCircuit.cnot02
import Qpu.Processing.QuantumCircuit.cnot12
import Qpu.Processing.QuantumCircuit.swap01

namespace QuantumCircuit

/-- routing preserves the function: SWAP(0,1) · CNOT(1,2) · SWAP(0,1) is exactly CNOT(0,2) -/
theorem swap_routing : Same 8 (mm 8 (mm 8 swap01 cnot12) swap01) cnot02 := by decide +kernel

end QuantumCircuit
