import Qpu.General.Koblitz.f233
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k233_step_3 : sqRun f233 0x10a5d0879325aa8c979ba4959aebd81f6b814348abc8b29d6d7a2fd33c3 50 = 0x139bb9105b189842b051388f8b458da164c94d0a880ceeab674f8bb7176 := by decide +kernel

end Koblitz
