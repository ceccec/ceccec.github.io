import Qpu.General.Nist.nistAcvpCrossModePairs
import Qpu.General.Nist.nistAcvpPinnedFiles
import Qpu.General.Nist.nistApprovedHashesPinned
import Qpu.General.Nist.nistHmacSuitesPinned

namespace Nist

theorem nist_acvp_cnsa_vectors_complete :
    nistApprovedHashesPinned = 12 ∧ nistHmacSuitesPinned = 5 ∧
    nistAcvpPinnedFiles ≥ 50 ∧ nistAcvpCrossModePairs = 8 := by decide +kernel

end Nist
