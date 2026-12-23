import Qpu.General.Xmss.pkBytes
import Qpu.General.Xmss.sigBytes

namespace MlDsa

/-- The key and signature lengths agree with the CNSA 2.0 registers the tree already holds, so neither
is typed in one place without the other deciding it. -/
theorem ml_dsa_87_lengths_agree_with_the_cnsa_registers :
    pkBytes = Nist.cnsa2MlDsa87Pk ∧ sigBytes = Nist.cnsa2MlDsa87Sig
      ∧ pkBytes = 2592 ∧ sigBytes = 4627 := by decide +kernel

end MlDsa
