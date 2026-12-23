import Qpu.General.Mint.mint
import Qpu.General.MlDsa.k

theorem mintOf_succ (k : Nat) : mint (k + 1) = mint k + mint k := rfl
