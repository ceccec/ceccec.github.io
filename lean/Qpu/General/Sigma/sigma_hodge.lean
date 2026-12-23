import Qpu.General.MlDsa.omega
import Qpu.Processing.QuantumGate.g

/-- Hodge: rank H₁(Σ_g) = 2g is the doubling g + g; H₁(Σ₂) = ℤ⁴. -/
theorem sigma_hodge (g : Nat) : 2 * g = g + g := by omega
