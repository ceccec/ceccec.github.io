import Qpu.Communication.QuantumCommunication.TwoCoins
import Qpu.Communication.QuantumCommunication.superdense_exact
import Qpu.Communication.QuantumCommunication.teleport_exact

namespace QuantumCommunication

/-- over one shared Bell pair, superdense coding and teleportation exchange one qubit for two classical bits both ways -/
theorem two_coins_one_qubit : TwoCoins := ⟨superdense_exact, teleport_exact⟩

end QuantumCommunication
