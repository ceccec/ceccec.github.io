import Qpu.General.Config.coinQubitSpace
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.coins_two
import Qpu.General.Lattice.hexbit

namespace Config

/-- The coins are 2, the hexbit they mint is 4 qubits, and those span 16 states. -/
theorem coin_qubit_space : coins = 2 ∧ hexbit = 4 ∧ coinQubitSpace = 16 := ⟨coins_two, rfl, rfl⟩

end Config
