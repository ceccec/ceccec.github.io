import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.rays
import Qpu.General.Sigma.sigma_reflect

/-- COMBINATORICS: Pascal's symmetry choose n k = choose n (n − k) IS σ on the lower index — the binomial reflection,
    fixed at k = n/2. Witness n = rays (7), k = coins (2): choose 7 2 = choose 7 5 = 21, and σ∘σ returns coins. -/
theorem sigma_choose : choose rays coins = choose rays (rays - coins) ∧ rays - (rays - coins) = coins :=
  ⟨rfl, sigma_reflect rays coins (Nat.le_of_ble_eq_true rfl)⟩
