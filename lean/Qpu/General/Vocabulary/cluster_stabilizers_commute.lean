import Qpu.General.MlKem.q
import Qpu.General.Vocabulary.commutes

namespace Vocabulary

/-- 3.4.14 one-way quantum computing: the cluster state has one stabilizer for each qubit, and they all commute. -/
theorem cluster_stabilizers_commute :
    clusterStabilizers.length = 3 ∧
    (clusterStabilizers.all fun p => clusterStabilizers.all fun q => commutes p q) = true := by decide

end Vocabulary
