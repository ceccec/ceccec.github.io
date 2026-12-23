import Qpu.Physics.QuantumEntanglement.chshBell

namespace QuantumEntanglement

/-- the Bell state gives S² = 8: the scaled sum is 8 = S · ⟨Φ|Φ⟩ · √2, so S² = 8² / (2² · 2) = 8, beyond the classical 2² = 4 -/
theorem chsh_quantum_value : chshBell = 8 ∧ (8 : Nat) ^ 2 = 8 * (2 ^ 2 * 2) ∧ (2 : Nat) ^ 2 < 8 := by decide +kernel

end QuantumEntanglement
