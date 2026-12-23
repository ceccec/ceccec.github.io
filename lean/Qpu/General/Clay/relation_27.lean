import Qpu.Application.Shor.half
import Qpu.General.AesGcm
import Qpu.General.Koblitz.powMod
import Qpu.General.Lattice.n
import Qpu.General.Lattice.plane

/-- Qft, Shor meet at 27. -/
theorem relation_27 : powMod n n bits = powMod n n plane ∧ powMod n n bits = half n plane := ⟨rfl, rfl⟩
