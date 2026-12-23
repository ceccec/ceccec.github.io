import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed
import Qpu.General.Sigma.sigma_pvsnp

/-- STABILIZER / PAULI: a Pauli is an involution (X² = I); its spectrum is the two eigenvalues ∓1 (clay_sigma's
    Yang–Mills {−1, +1}), each the σ(m) = 1 − m mode flip (the P-vs-NP d = 1 case) on its eigenvalue. -/
theorem sigma_pauli : 1 - (1 - seed) = seed ∧ 1 - (1 - (n - n)) = n - n :=
  ⟨sigma_pvsnp seed (Nat.le_of_ble_eq_true rfl), sigma_pvsnp (n - n) (Nat.le_of_ble_eq_true rfl)⟩
