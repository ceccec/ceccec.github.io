import Qpu.General.MlDsa.omega
import Qpu.Processing.QuantumGate.g

namespace Coupler

/-- the coupling is off at detuning Δ when the direct and mediated terms cancel, for every design -/
theorem off (g₁ g₂ g₁₂ Δ : Nat) (h : g₁₂ * Δ = g₁ * g₂) : g₁ * g₂ - g₁₂ * Δ = 0 := by omega

end Coupler
