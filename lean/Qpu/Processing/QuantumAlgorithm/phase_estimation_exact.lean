import Qpu.General.MlDsa.k
import Qpu.Processing.QuantumAlgorithm.iqft
import Qpu.Processing.QuantumAlgorithm.sum8
import Qpu.Processing.QuantumAlgorithm.wPow

namespace QuantumAlgorithm

/-- phase estimation: the register holding ω^(jk) on |j⟩ for the eigenphase k/8 returns exactly |k⟩ under the inverse QFT -/
theorem phase_estimation_exact : ∀ k, k < 8 → ∀ r, r < 8 → sum8 (fun j => iqft r j * wPow (j * k)) = if r = k then 8 else 0 := by decide +kernel

end QuantumAlgorithm
