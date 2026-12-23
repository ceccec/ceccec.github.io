import Qpu.Physics.QuantumEntanglement.chshWins

namespace Qpu.Verify.Entangle

/-- Control: the bound is tight. -/
theorem chsh_bound_is_tight : chshWins false false false false = 3 := by decide

end Qpu.Verify.Entangle
