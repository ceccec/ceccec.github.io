import Qpu.General.MachineLearning.FederatedLearning.halve

namespace Qpu.Federated

theorem halve_le (r L : Nat) : halve r L ≤ L := by
  induction r generalizing L with
  | zero => exact Nat.le_refl L
  | succ r ih => exact Nat.le_trans (ih (L / 2)) (Nat.div_le_self L 2)

end Qpu.Federated
