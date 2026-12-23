import Qpu.General.Combinatorics.choose
import Qpu.General.MlDsa.k

theorem choose_zero_succ (k : Nat) : choose 0 (k + 1) = 0 := rfl
