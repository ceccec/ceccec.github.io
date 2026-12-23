import Qpu.General.Nist.cnsa2Aes256GroverBits
import Qpu.General.Nist.cnsa2Aes256Iv
import Qpu.General.Nist.cnsa2Aes256Key
import Qpu.General.Nist.cnsa2Aes256Tag
import Qpu.General.Nist.cnsa2Sha384Bytes
import Qpu.General.Nist.cnsa2Sha512Bytes

namespace Nist

theorem cnsa2_symmetric_hash_bounds :
    cnsa2Aes256Key = 32 ∧ cnsa2Aes256Iv = 12 ∧ cnsa2Aes256Tag = 16 ∧
    256 / 2 = cnsa2Aes256GroverBits ∧ cnsa2Sha384Bytes = 48 ∧ cnsa2Sha512Bytes = 64 := by decide +kernel

end Nist
