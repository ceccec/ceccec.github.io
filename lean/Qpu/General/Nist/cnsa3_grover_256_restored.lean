import Qpu.General.Nist.cnsa2Aes256GroverBits
import Qpu.General.Nist.cnsa3GroverFloorBits
import Qpu.General.Nist.cnsa3KeyBits

namespace Nist

theorem cnsa3_grover_256_restored :
    cnsa3KeyBits / 2 = cnsa3GroverFloorBits ∧ cnsa3GroverFloorBits = 2 * cnsa2Aes256GroverBits := by decide +kernel

end Nist
