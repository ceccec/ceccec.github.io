import Qpu.General.Lattice.hexbit
import Qpu.Information.Qubit.rows
import Qpu.Processing.QuantumProcessor.reach
import Qpu.Processing.QuantumProcessor.sites

namespace QuantumProcessor

/-- every site of the register's grid is reached from (0, 0): the coupling graph is connected -/
theorem connected : ∀ x ∈ sites hexbit, x ∈ reach hexbit ((rows hexbit).length + 4) := by
  have h : (sites hexbit).all (fun x => (reach hexbit ((rows hexbit).length + 4)).contains x) = true := by
    decide +kernel
  simpa [List.all_eq_true] using h

end QuantumProcessor
