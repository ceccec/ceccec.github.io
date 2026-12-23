import Qpu.General.Sha3.b
import Qpu.Processing.QuantumErrorCorrection.bitChecks
import Qpu.Processing.QuantumErrorCorrection.flags
import Qpu.Processing.QuantumErrorCorrection.phaseChecks

namespace QuantumErrorCorrection

/-- Shor: every single bit flip trips its own syndrome, and every single phase flip names its block -/
theorem shor_nine : (∀ a, a < 9 → flags bitChecks a ≠ flags bitChecks 9 ∧ ∀ b, b < 9 → flags bitChecks a = flags bitChecks b → a = b) ∧
    ∀ a, a < 9 → flags phaseChecks a ≠ flags phaseChecks 9 ∧ ∀ b, b < 9 → (flags phaseChecks a = flags phaseChecks b ↔ a / 3 = b / 3) := by decide

end QuantumErrorCorrection
