import Qpu.General.AesGcm
import Qpu.General.Koblitz.powMod
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.n
import Qpu.General.Lattice.plane

/-- Qaoa, Qft, Shor meet at 9. -/
theorem relation_9 : powMod n coins bits = powMod n coins faces ∧ powMod n coins bits = powMod n coins plane := ⟨rfl, rfl⟩
