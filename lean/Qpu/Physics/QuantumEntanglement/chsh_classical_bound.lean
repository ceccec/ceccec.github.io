import Qpu.Physics.QuantumEntanglement.chshWins

namespace Qpu.Verify.Entangle

/-- Classical bound: no local deterministic strategy wins all four rounds. -/
theorem chsh_classical_bound (a0 a1 b0 b1 : Bool) : chshWins a0 a1 b0 b1 ≤ 3 := by
  cases a0 <;> cases a1 <;> cases b0 <;> cases b1 <;> decide

end Qpu.Verify.Entangle
