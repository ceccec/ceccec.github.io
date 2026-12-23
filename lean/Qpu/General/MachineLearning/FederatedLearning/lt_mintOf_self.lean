import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ
import Qpu.General.Mint.mintOf_zero
import Qpu.General.MlDsa.omega

namespace Qpu.Federated

theorem lt_mintOf_self (L : Nat) : L < mint L := by
  induction L with
  | zero => rw [mintOf_zero]; exact Nat.zero_lt_one
  | succ L ih => rw [mintOf_succ]; omega

end Qpu.Federated
