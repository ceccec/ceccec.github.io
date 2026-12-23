import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 2. `p` is a parent of `v` exactly when the edge `(p, v)` is present. -/
theorem mem_parents {g : Dag} {p v : Nat} : p ∈ g.parents v ↔ (p, v) ∈ g.edges := by
  unfold Dag.parents
  constructor
  · intro h
    obtain ⟨⟨a, b⟩, hab, hap⟩ := List.mem_map.mp h
    have := List.mem_filter.mp hab
    simp at hap this
    subst hap
    rw [← this.2]
    exact this.1
  · intro h
    exact List.mem_map.mpr ⟨(p, v), List.mem_filter.mpr ⟨h, by simp⟩, rfl⟩

end Qpu.CausalInference
