import Qpu.General.Koblitz.f283
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k283_step_4 : sqRun f283 0x105f36180294e9f1c0812a3d5b9315eefdf39f6daa25f9d7f671a2ac388d39c37da14f7 50 = 0x6aed6d3b87c6dc40c759af6319c564677a2fc4e5a194ab0143f0cdbd765b0ee1818772d := by decide +kernel

end Koblitz
