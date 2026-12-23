import Qpu.Physics.QuantumEntanglement.quantumCheck

namespace Qpu.Verify.Entangle

/-- The entangled GHZ trinity strategy wins 4/4 — strictly above the classical ceiling of 3. -/
theorem ghz_quantum_wins_all_four :
    quantumCheck 0 false false false +
    quantumCheck 1 false true true +
    quantumCheck 2 true false true +
    quantumCheck 3 true true false = 4 := by decide

end Qpu.Verify.Entangle
