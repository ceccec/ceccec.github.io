import Qpu.General.MlDsa.k
import Qpu.General.Sha3.w
import Qpu.Information.Qubit.effective

namespace Qubit

/-- `k` addresses chained by their handles hold `k` times one address: the register has no width ceiling -/
theorem chains (k w : Nat) : (List.replicate k (effective w)).sum = k * effective w := by
  induction k with
  | zero => simp
  | succ k ih => simp [List.replicate_succ, ih, Nat.succ_mul, Nat.add_comm]

end Qubit
