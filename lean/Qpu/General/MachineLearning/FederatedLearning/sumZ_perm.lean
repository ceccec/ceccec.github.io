import Qpu.General.MachineLearning.FederatedLearning.sumZ
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b
import Qpu.General.Sha3.l
import Qpu.Processing.QuantumGate.swap

namespace Qpu.Federated

/-- The sum does not depend on the order of the summands. -/
theorem sumZ_perm {a b : List Int} (h : a.Perm b) : sumZ a = sumZ b := by
  induction h with
  | nil => rfl
  | cons x _ ih => simp [sumZ, ih]
  | swap x y l => simp only [sumZ]; omega
  | trans _ _ ih₁ ih₂ => exact ih₁.trans ih₂

end Qpu.Federated
