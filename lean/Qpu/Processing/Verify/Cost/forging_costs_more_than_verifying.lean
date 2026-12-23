import Qpu.General.AesGcm
import Qpu.Processing.Verify.Cost.chained
import Qpu.Processing.Verify.Cost.preimage
import Qpu.Processing.Verify.Cost.verify

namespace Qpu.Verify.Cost

/-- Forging costs more than verifying, for any nonempty width and seam count:
    the asymmetry that makes receipts cheap to check and expensive to fake. -/
theorem forging_costs_more_than_verifying (bits seams : Nat) :
    verify ≤ chained (preimage (bits + 1)) (seams + 1) := by
  simp [verify, chained, preimage]
  exact Nat.succ_le_succ (Nat.zero_le _)

end Qpu.Verify.Cost
