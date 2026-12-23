import Qpu.General.AesGcm
import Qpu.General.Koblitz.powMod
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.rays

/-- Qft, Shor, Surfacecode meet at 17. -/
theorem relation_17 : powMod n hexbit bits = powMod n plane bits ∧ powMod n hexbit bits = powMod rays coins bits := ⟨rfl, rfl⟩
