import Qpu.General.Lattice.hexbit
import Qpu.General.Sha3.l
import Qpu.Processing.QuantumProcessor.Layers.edges
import Qpu.Processing.QuantumProcessor.Layers.layer
import Qpu.Processing.QuantumProcessor.Layers.touching
import Qpu.Processing.QuantumProcessor.sites

namespace QuantumProcessor.Layers

/-- every coupler sits in one of four layers, and within a layer no qubit is touched twice: four rounds drive every coupler -/
theorem layers_four : (∀ e ∈ edges hexbit, layer e < 4) ∧ ∀ x ∈ sites hexbit, ∀ l, l < 4 → touching hexbit l x ≤ 1 := by
  have h1 : (edges hexbit).all (fun e => decide (layer e < 4)) = true := by decide +kernel
  have h2 : (sites hexbit).all (fun x => (List.range 4).all fun l => decide (touching hexbit l x ≤ 1)) = true := by decide +kernel
  refine ⟨by simpa [List.all_eq_true] using h1, fun x hx l hl => ?_⟩
  have := (List.all_eq_true.mp h2) x hx
  simpa [List.all_eq_true, List.mem_range, hl] using (List.all_eq_true.mp this) l (List.mem_range.mpr hl)

end QuantumProcessor.Layers
