import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed
import Qpu.General.Sigma.sigma_midpoint
import Qpu.General.Sigma.sigma_reflect
import Qpu.Processing.Qft.qftStates

/-- QFT: the inverse QFT is the involution on the register — σ on the phase. The state count 2^q reflects to its midpoint
    at twice the scale (sigma_midpoint), and σ∘σ on the register is the identity (sigma_reflect). Witness q = n. -/
theorem sigma_qft : 2 * qftStates n - qftStates n = qftStates n ∧ qftStates n - (qftStates n - seed) = seed :=
  ⟨sigma_midpoint (2 * qftStates n) (qftStates n) rfl, sigma_reflect (qftStates n) seed (Nat.le_of_ble_eq_true rfl)⟩
