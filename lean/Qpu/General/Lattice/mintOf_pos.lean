import Qpu.General.Lattice.mintOf_ge_seed
import Qpu.General.Lattice.seed_eq
import Qpu.General.Mint.mint
import Qpu.General.MlDsa.k

theorem mintOf_pos (k : Nat) : 0 < mint k := Nat.lt_of_lt_of_le (Nat.succ_pos 0) (by have h := mintOf_ge_seed k; rw [seed_eq] at h; exact h)
