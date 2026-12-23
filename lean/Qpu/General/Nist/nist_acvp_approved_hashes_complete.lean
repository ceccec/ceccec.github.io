import Qpu.General.Nist.nistApprovedHashesCount
import Qpu.General.Nist.nistApprovedHashesPinned

namespace Nist

theorem nist_acvp_approved_hashes_complete :
    nistApprovedHashesPinned = nistApprovedHashesCount := by decide +kernel

end Nist
