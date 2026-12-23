import Qpu.General.MachineLearning.FederatedLearning.messagesPerRound
import Qpu.General.MlDsa.k
import Qpu.General.Sha3.rounds

namespace Qpu.Federated

def totalMessages (rounds clients k : Nat) : Nat := rounds * messagesPerRound clients k



end Qpu.Federated
