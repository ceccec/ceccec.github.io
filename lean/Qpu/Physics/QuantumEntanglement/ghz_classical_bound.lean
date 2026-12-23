import Qpu.Physics.QuantumEntanglement.ghzWins

namespace Qpu.Verify.Entangle

/-- Mermin's bound: no deterministic classical strategy wins all four. -/
theorem ghz_classical_bound (a0 a1 b0 b1 c0 c1 : Bool) : ghzWins a0 a1 b0 b1 c0 c1 ≤ 3 := by
  cases a0 <;> cases a1 <;> cases b0 <;> cases b1 <;> cases c0 <;> cases c1 <;> decide

end Qpu.Verify.Entangle
