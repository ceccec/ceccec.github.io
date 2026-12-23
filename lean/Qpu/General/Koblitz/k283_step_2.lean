import Qpu.General.Koblitz.f283
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k283_step_2 : sqRun f283 0x1502ebe753d017a16bcd196be2e8a5de32d8a8c6e8202d4cf7637da505c2d83cf2cd33c 50 = 0x178e7902f5b09ce6e399639f9ebe38afe3c4c9560fd07a91ee4e9575627739d6aa414b9 := by decide +kernel

end Koblitz
