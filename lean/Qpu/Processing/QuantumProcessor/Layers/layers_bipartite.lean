import Qpu.General.Lattice.hexbit
import Qpu.Processing.QuantumProcessor.Layers.colour
import Qpu.Processing.QuantumProcessor.Layers.edges

namespace QuantumProcessor.Layers

/-- every coupler joins the two colours: the coupling graph is bipartite -/
theorem layers_bipartite : ∀ e ∈ edges hexbit, colour e.1 ≠ colour e.2 := by
  have h : (edges hexbit).all (fun e => decide (colour e.1 ≠ colour e.2)) = true := by decide +kernel
  simpa [List.all_eq_true] using h

end QuantumProcessor.Layers
