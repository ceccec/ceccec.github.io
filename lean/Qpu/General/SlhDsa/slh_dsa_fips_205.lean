import Qpu.General.SlhDsa.skBytes
import Qpu.General.Xmss.pkBytes

namespace SlhDsa

/-- Each public key is twice its security parameter and each private key four times it. -/
theorem slh_dsa_fips_205 :
    pkBytes 16 = 32 ∧ pkBytes 24 = 48 ∧ pkBytes 32 = 64 ∧ skBytes 16 = 64 ∧ skBytes 24 = 96
      ∧ skBytes 32 = 128 := by decide

end SlhDsa
