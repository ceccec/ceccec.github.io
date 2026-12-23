import Qpu.General.Pbkdf.iterations
import Qpu.General.Pbkdf.saltBytes
import Qpu.General.Xmss.hashBytes

namespace Pbkdf

/-- The floors and the output width are the ones SP 800-132 states. -/
theorem pbkdf_sp_800_132_floors :
    saltBytes = 16 ∧ saltBytes * _root_.vertices = 128 ∧ iterations = 1000 ∧ hashBytes = 32 := by
  decide +kernel

end Pbkdf
