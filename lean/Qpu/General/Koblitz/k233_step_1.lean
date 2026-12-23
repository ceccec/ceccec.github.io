import Qpu.General.Koblitz.f233
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k233_step_1 : sqRun f233 0x1c2902600148dae0c69586ecd933e0f0899586f70c41f76b4f5cc9f4468 50 = 0xd4a5bd5cb1539bf07e586511c9f7e24c5e1ead9425de69294bcd808698 := by decide +kernel

end Koblitz
