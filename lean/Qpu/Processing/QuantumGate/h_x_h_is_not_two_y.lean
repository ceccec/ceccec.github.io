import Qpu.Processing.QuantumGate.g
import Qpu.Processing.QuantumGate.matX
import Qpu.Processing.QuantumGate.scaledH

namespace Qpu.Verify.Gate

/-- Negative control: H X H = 2Z, never 2Y. -/
theorem h_x_h_is_not_two_y : scaledH * matX * scaledH ≠ ⟨g 0, ⟨0, -2⟩, ⟨0, 2⟩, g 0⟩ := by decide

end Qpu.Verify.Gate
