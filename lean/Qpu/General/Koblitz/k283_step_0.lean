import Qpu.General.Koblitz.f283
import Qpu.General.Koblitz.sqRun

namespace Koblitz

theorem k283_step_0 : sqRun f283 0x2 50 = 0x138e261dc5acd6fcb172c842361a18ed9a71fcb51cefb4bca67ee5d66b8c8b89ec19caf := by decide +kernel

end Koblitz
