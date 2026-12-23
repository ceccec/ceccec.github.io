import Qpu.Processing.QuantumGate.g
import Qpu.Processing.QuantumGate.matZ
import Qpu.Processing.QuantumGate.scaledH

namespace Qpu.Verify.Gate

/-- H Z H = X in scaled units: (√2 H)·Z·(√2 H) = 2X. -/
theorem h_z_h_is_two_x : scaledH * matZ * scaledH = ⟨g 0, g 2, g 2, g 0⟩ := by decide

end Qpu.Verify.Gate
