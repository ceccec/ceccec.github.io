import Qpu.General.MlDsa.omega

/-- P vs NP: the mode flip σ(m) = 1 − m is the d = 1 reflection, an involution on m ≤ 1. -/
theorem sigma_pvsnp (m : Nat) (h : m ≤ 1) : 1 - (1 - m) = m := by omega
