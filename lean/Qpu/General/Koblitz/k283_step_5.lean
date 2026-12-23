import Qpu.General.Koblitz.f283
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k283_step_5 : sqRun f283 0x6aed6d3b87c6dc40c759af6319c564677a2fc4e5a194ab0143f0cdbd765b0ee1818772d 33 = 0x2 := by decide +kernel

end Koblitz
