import Qpu.General.Lattice.mintOf_pos
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.k

theorem mintOf_lt_succ (k : Nat) : mint k < mint (k + 1) := by rw [mintOf_succ]; exact Nat.lt_add_of_pos_right (mintOf_pos k)
