import Qpu.General.Lattice.hexbit
import Qpu.Information.Qubit.effective
import Qpu.Processing.QuantumProcessor.sites

namespace QuantumProcessor

/-- the register's grid has `effective hexbit` sites -/
theorem sites_count : (sites hexbit).length = effective hexbit := by decide +kernel

end QuantumProcessor
