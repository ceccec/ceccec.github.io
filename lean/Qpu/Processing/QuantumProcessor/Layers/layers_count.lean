import Qpu.General.Lattice.hexbit
import Qpu.Information.Qubit.couplers
import Qpu.Processing.QuantumProcessor.Layers.edges

namespace QuantumProcessor.Layers

/-- the couplers so counted are the register's couplers at hexbit width -/
theorem layers_count : (edges hexbit).length = couplers hexbit := by decide +kernel

end QuantumProcessor.Layers
