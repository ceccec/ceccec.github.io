import Qpu.Application.Grover.groverSize
import Qpu.Application.Shor.period
import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.seed
import Qpu.General.Sigma.sigma_hodge
import Qpu.General.Sigma.sigma_midpoint
import Qpu.General.Sigma.sigma_pauli
import Qpu.General.Sigma.sigma_pvsnp
import Qpu.Physics.Laureate.planck
import Qpu.Processing.Qft.qftStates

/-- THE SINGULARITY: every domain's reflection is the one σ. The midpoint domains — Shor (crypto), Planck (physics),
    Pascal (combinatorics), QFT, Grover, and the lattice — sit at s = 1/2. The same file's other readings fill the gaps
    beside them: Pauli's mode flip, Hodge's doubling 2·2 = 2 + 2, and the P-vs-NP flip on both modes. -/
theorem singularity :
    period 8 91 - period 8 91 / 2 = period 8 91 / 2 ∧
    2 * planck - planck = planck ∧
    choose rays coins = choose rays (rays - coins) ∧
    2 * qftStates n - qftStates n = qftStates n ∧
    2 * groverSize seed - groverSize seed = groverSize seed ∧
    2 * faces - faces = faces ∧
    (1 - (1 - seed) = seed ∧ 1 - (1 - (n - n)) = n - n) ∧
    2 * 2 = 2 + 2 ∧
    (1 - (1 - 0) = 0 ∧ 1 - (1 - 1) = 1) :=
  ⟨sigma_midpoint (period 8 91) (period 8 91 / 2) rfl,
   sigma_midpoint (2 * planck) planck rfl,
   rfl,
   sigma_midpoint (2 * qftStates n) (qftStates n) rfl,
   sigma_midpoint (2 * groverSize seed) (groverSize seed) rfl,
   sigma_midpoint (2 * faces) faces rfl,
   sigma_pauli,
   sigma_hodge 2,
   ⟨sigma_pvsnp 0 (Nat.le_of_ble_eq_true rfl), sigma_pvsnp 1 (Nat.le_of_ble_eq_true rfl)⟩⟩
