import Qpu.General.Koblitz.f233
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k233_step_4 : sqRun f233 0x139bb9105b189842b051388f8b458da164c94d0a880ceeab674f8bb7176 33 = 0x2 := by decide +kernel

end Koblitz
