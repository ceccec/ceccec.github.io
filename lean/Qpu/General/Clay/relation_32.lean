import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.AesGcm
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.vertices
import Qpu.Processing.Annealing.chimera

/-- Annealing, Lattice, Mint, Qaoa, Qft, Shor, Stabilizer meet at 32. -/
theorem relation_32 : bits = chimera coins ∧ bits = qaoaZz vertices hexbit := ⟨rfl, rfl⟩
