import Qpu.General.MlDsa.omega

/-- A reflection is fixed exactly at the midpoint: σ_d(x) = x when 2x = d (Riemann's s = 1/2). -/
theorem sigma_midpoint (d x : Nat) (h : 2 * x = d) : d - x = x := by omega
