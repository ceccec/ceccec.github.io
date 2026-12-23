
namespace Qpu.Verify.Stabilizer

/-- Positive control: T has order 8 (from `QuantumGate.t_gate`). -/
theorem test_t_order_is_eight : QuantumGate.SameW (QuantumGate.powW QuantumGate.TW 8) QuantumGate.idW :=
  QuantumGate.t_gate.2.1

end Qpu.Verify.Stabilizer
