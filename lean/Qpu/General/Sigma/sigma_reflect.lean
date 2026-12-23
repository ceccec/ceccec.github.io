import Qpu.General.MlDsa.omega

/-- The quantum reflection σ_d(x) = d − x is an involution on x ≤ d: σ(σ(x)) = x. -/
theorem sigma_reflect (d x : Nat) (h : x ≤ d) : d - (d - x) = x := by omega
