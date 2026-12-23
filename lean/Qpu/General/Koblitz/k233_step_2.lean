import Qpu.General.Koblitz.f233
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k233_step_2 : sqRun f233 0xd4a5bd5cb1539bf07e586511c9f7e24c5e1ead9425de69294bcd808698 50 = 0x10a5d0879325aa8c979ba4959aebd81f6b814348abc8b29d6d7a2fd33c3 := by decide +kernel

end Koblitz
