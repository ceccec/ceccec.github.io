import Qpu.General.AesGcm
import Qpu.General.Lattice.amplitudes
import Qpu.General.Mint.mint
import Qpu.Processing.Qft.qftStates

/-- Lattice, Mint, Qft, Stabilizer meet at 4294967296. -/
theorem relation_4294967296 : amplitudes = mint bits ∧ amplitudes = qftStates bits := ⟨rfl, rfl⟩
