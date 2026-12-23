
namespace Qpu.Verify.Stabilizer

/-- Negative control: T does not commute with Hadamard. -/
theorem test_t_does_not_commute_with_hadamard :
    ¬ (QuantumGate.SameW (QuantumGate.mmW QuantumGate.HW QuantumGate.TW) (QuantumGate.mmW QuantumGate.TW QuantumGate.HW)) := by
  intro h
  exact (QuantumGate.t_gate.2.2.2 h).elim

end Qpu.Verify.Stabilizer
