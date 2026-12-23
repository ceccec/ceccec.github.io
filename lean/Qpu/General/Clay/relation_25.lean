import Qpu.General.AesGcm
import Qpu.General.Koblitz.powMod
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.plane

/-- Grover, Physics, Qaoa, Shor, Surfacecode meet at 25. -/
theorem relation_25 : powMod n hexbit plane = powMod n faces bits ∧ powMod n hexbit plane = powMod n plane plane := ⟨rfl, rfl⟩
