import Qpu.General.Sigma.sigma_reflect

/-- σ_10 is an involution on every seed of the vortex: reflecting twice is the seed, by sigma_reflect. -/
theorem sigma_ten_involution (x : Nat) (h : x ≤ 10) : 10 - (10 - x) = x := sigma_reflect 10 x h
