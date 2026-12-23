import Qpu.Processing.QuantumGate.scaledH

namespace Qpu.Verify.Gate

/-- (√2·H)² = 2·I — Hadamard unitarity in scaled units. -/
theorem h_unitary : scaledH * scaledH = M2.two := by decide

end Qpu.Verify.Gate
