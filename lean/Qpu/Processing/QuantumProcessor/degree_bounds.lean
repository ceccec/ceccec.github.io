import Qpu.General.Lattice.hexbit
import Qpu.Processing.QuantumProcessor.degree
import Qpu.Processing.QuantumProcessor.sites

namespace QuantumProcessor

/-- every site has at least two and at most four couplers -/
theorem degree_bounds : ∀ x ∈ sites hexbit, 2 ≤ degree hexbit x ∧ degree hexbit x ≤ 4 := by
  have h : (sites hexbit).all (fun x => decide (2 ≤ degree hexbit x) && decide (degree hexbit x ≤ 4)) = true := by
    decide +kernel
  simpa [List.all_eq_true] using h

end QuantumProcessor
