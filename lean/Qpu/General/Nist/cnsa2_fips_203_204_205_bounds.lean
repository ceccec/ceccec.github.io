import Qpu.General.Nist.cnsa2ContextMax
import Qpu.General.Nist.cnsa2MlDsa87Pk
import Qpu.General.Nist.cnsa2MlDsa87Sig
import Qpu.General.Nist.cnsa2MlKem1024Ct
import Qpu.General.Nist.cnsa2MlKem1024Pk
import Qpu.General.Nist.cnsa2MlKem1024Ss
import Qpu.General.Nist.cnsa2SlhDsa256Pk

namespace Nist

theorem cnsa2_fips_203_204_205_bounds :
    cnsa2MlKem1024Pk = 1568 ∧ cnsa2MlKem1024Ct = 1568 ∧ cnsa2MlKem1024Ss = 32 ∧
    cnsa2MlDsa87Pk = 2592 ∧ cnsa2MlDsa87Sig = 4627 ∧ cnsa2ContextMax = 255 ∧
    cnsa2SlhDsa256Pk = 64 := by decide +kernel

end Nist
