import Qpu.Physics.QuantumEntanglement.ghzWins

namespace Qpu.Verify.Entangle

/-- Negative control: a representative local strategy loses. -/
theorem ghz_uniform_strategy_loses : ghzWins false false false false false false < 4 := by decide

end Qpu.Verify.Entangle
