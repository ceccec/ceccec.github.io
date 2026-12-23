import Qpu.General.MlDsa.omega
import Qpu.Processing.QuantumCircuit.routedGates

namespace QuantumCircuit

/-- a routed CNOT at distance `d ≥ 1` takes `2·d − 1` gates in sequence, so its depth is at most `2·d − 1`; at distance 2 that is
the three gates of `swap_routing` -/
theorem routed_depth (d : Nat) (h : 1 ≤ d) : routedGates d = 2 * d - 1 ∧ routedGates 2 = 3 := by
  unfold routedGates
  exact ⟨by omega, rfl⟩

end QuantumCircuit
