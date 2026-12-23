import Qpu.General.Koblitz.f283
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k283_step_3 : sqRun f283 0x178e7902f5b09ce6e399639f9ebe38afe3c4c9560fd07a91ee4e9575627739d6aa414b9 50 = 0x105f36180294e9f1c0812a3d5b9315eefdf39f6daa25f9d7f671a2ac388d39c37da14f7 := by decide +kernel

end Koblitz
