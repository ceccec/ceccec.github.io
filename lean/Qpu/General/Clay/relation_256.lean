import Qpu.Application.Grover.groverSize
import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.AesGcm
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

/-- Grover, Mint, Qaoa, Qft, Shor, Stabilizer meet at 256. -/
theorem relation_256 : mint vertices = groverSize hexbit ∧ mint vertices = qaoaZz vertices bits := ⟨rfl, rfl⟩
