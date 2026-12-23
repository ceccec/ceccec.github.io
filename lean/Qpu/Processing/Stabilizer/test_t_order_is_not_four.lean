
namespace Qpu.Verify.Stabilizer

/-- Negative control: T does not have order 4. -/
theorem test_t_order_is_not_four : ¬ QuantumGate.SameW (QuantumGate.powW QuantumGate.TW 4) QuantumGate.idW :=
  QuantumGate.t_gate.2.2.1

end Qpu.Verify.Stabilizer
