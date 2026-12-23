import Qpu.General.Koblitz.f409
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k409_step_8 : sqRun f409 0x400000000000010200208000800824810010c1022000008000000089009248104108024282004081002008580144001000 9 = 0x2 := by decide +kernel

end Koblitz
