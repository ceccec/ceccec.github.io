import Qpu.General.MachineLearning.FederatedLearning.messagesPerRound
import Qpu.General.MachineLearning.FederatedLearning.totalMessages
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.rounds

namespace Qpu.Federated

/-- Communication lower bound: `rounds · clients` messages at least, whatever the share count `k ≥ 1`. -/
theorem communication_lower_bound (rounds clients k : Nat) (hk : 0 < k) :
    rounds * clients ≤ totalMessages rounds clients k := by
  unfold totalMessages messagesPerRound
  rw [← Nat.mul_assoc]
  exact Nat.le_mul_of_pos_right _ hk

end Qpu.Federated
