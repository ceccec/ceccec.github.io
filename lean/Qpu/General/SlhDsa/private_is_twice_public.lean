import Qpu.General.Lattice.n
import Qpu.General.SlhDsa.skBytes
import Qpu.General.Xmss.pkBytes

namespace SlhDsa

/-- A private key is twice its public key, at every parameter set the standard names. -/
theorem private_is_twice_public :
    securityBytes.all (fun n => skBytes n == 2 * pkBytes n) = true := by decide

end SlhDsa
