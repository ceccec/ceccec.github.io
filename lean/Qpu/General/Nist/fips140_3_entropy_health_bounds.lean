import Qpu.General.Nist.fips140_3AptWindow
import Qpu.General.Nist.fips140_3DrbgReseedLimit
import Qpu.General.Nist.fips140_3RctCutoff

namespace Nist

theorem fips140_3_entropy_health_bounds :
    fips140_3RctCutoff 1 20 = 21 ∧ fips140_3RctCutoff 8 40 = 6 ∧
    fips140_3AptWindow = 512 ∧ fips140_3DrbgReseedLimit = 2 ^ 48 := by decide +kernel

end Nist
