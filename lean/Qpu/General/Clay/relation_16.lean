import Qpu.General.AesGcm
import Qpu.General.Koblitz.powMod
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.rays
import Qpu.General.Mint.mint

/-- Anyon, Grover, Mint, Qaoa, Qft, Shor, Stabilizer meet at 16. -/
theorem relation_16 : mint hexbit = powMod coins rays plane ∧ mint hexbit = powMod coins hexbit bits := ⟨rfl, rfl⟩
