import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.Signed
import Qpu.Processing.Stabilizer.applySignedS
import Qpu.Processing.Stabilizer.applySignedSdg

namespace Qpu.Verify.Stabilizer

theorem stabilizer_phase_dagger_undoes_phase (v : Signed) : applySignedSdg (applySignedS v) = v := by
  rcases v with ⟨s, ⟨a, b⟩⟩; cases s <;> cases a <;> cases b <;> decide

end Qpu.Verify.Stabilizer
