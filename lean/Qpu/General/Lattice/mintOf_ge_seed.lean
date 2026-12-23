import Qpu.General.Lattice.seed
import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ
import Qpu.General.Mint.mintOf_zero
import Qpu.General.MlDsa.k

theorem mintOf_ge_seed (k : Nat) : seed ≤ mint k := by rw [seed_eq]; induction k with | zero => rw [mintOf_zero]; exact Nat.le_refl 1 | succ k ih => rw [mintOf_succ]; exact Nat.le_trans ih (Nat.le_add_right (mint k) (mint k))
