import Qpu.General.Koblitz.f283
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k283_step_1 : sqRun f283 0x138e261dc5acd6fcb172c842361a18ed9a71fcb51cefb4bca67ee5d66b8c8b89ec19caf 50 = 0x1502ebe753d017a16bcd196be2e8a5de32d8a8c6e8202d4cf7637da505c2d83cf2cd33c := by decide +kernel

end Koblitz
