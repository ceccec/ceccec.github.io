import Qpu.Processing.QuantumGate.id4
import Qpu.Processing.QuantumGate.swap

namespace Qpu.Verify.Gate

/-- SWAP² = I₄. -/
theorem swap_is_an_involution : swap * swap = id4 := by decide

end Qpu.Verify.Gate
