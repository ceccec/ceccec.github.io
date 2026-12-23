import Qpu.General.MachineLearning.CausalInference.Dag
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.g

namespace Qpu.CausalInference

/-- Theorem 3. `c` is a child of `v` exactly when the edge `(v, c)` is present. -/
theorem mem_children {g : Dag} {c v : Nat} : c ∈ g.children v ↔ (v, c) ∈ g.edges := by
  unfold Dag.children
  constructor
  · intro h
    obtain ⟨⟨a, b⟩, hab, hap⟩ := List.mem_map.mp h
    have := List.mem_filter.mp hab
    simp at hap this
    subst hap
    rw [← this.2]
    exact this.1
  · intro h
    exact List.mem_map.mpr ⟨(v, c), List.mem_filter.mpr ⟨h, by simp⟩, rfl⟩

end Qpu.CausalInference
