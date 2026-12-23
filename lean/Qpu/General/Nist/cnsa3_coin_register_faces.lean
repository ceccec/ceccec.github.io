import Qpu.General.Nist.cnsa3CoinFaces
import Qpu.General.Nist.cnsa3CoinQubits
import Qpu.General.Nist.cnsa3SpongeCapacityBits
import Qpu.General.Nist.cnsa3StatefulCounters

namespace Nist

theorem cnsa3_coin_register_faces :
    cnsa3CoinQubits = 32 * 4 - 4 - 2 ∧ cnsa3CoinFaces = 2 * 7 ∧
    cnsa3SpongeCapacityBits = 1024 ∧ cnsa3StatefulCounters = 0 := by decide +kernel

end Nist
