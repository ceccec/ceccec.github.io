import Qpu.General.Koblitz.f409
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k409_step_0 : sqRun f409 0x2 50 = 0x179986b1405336855e88e7df45a06a4a80be82b37b5e87e7997def07f7bbc00c7f7c3b2d376825b6eb911ab8d53ae85b0498354 := by decide +kernel

end Koblitz
