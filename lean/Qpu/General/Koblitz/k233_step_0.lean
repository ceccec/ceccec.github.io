import Qpu.General.Koblitz.f233
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k233_step_0 : sqRun f233 0x2 50 = 0x1c2902600148dae0c69586ecd933e0f0899586f70c41f76b4f5cc9f4468 := by decide +kernel

end Koblitz
