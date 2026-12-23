import Qpu.Communication.QuantumCommunication.superdense
import Qpu.Communication.QuantumCommunication.teleport
import Qpu.General.Sha3.b

namespace QuantumCommunication
open HilbertSpace Operator QuantumGate QuantumEntanglement

/-- two coins make a coil: one qubit carries two classical bits, and two classical bits carry one qubit -/
def TwoCoins : Prop := (∀ m, m < 4 → ∀ r, r < 4 → (superdense m r ≠ 0 ↔ r = m)) ∧
  ∀ b, b < 2 → ∀ r, r < 8 → teleport b r = if r % 2 = b then 1 else 0



end QuantumCommunication
