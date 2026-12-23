import Qpu.Application.Shor.half
import Qpu.General.Koblitz.powMod
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays
import Qpu.Processing.Anyon.fibFusion

/-- Anyon, Qft, Shor, Surfacecode meet at 13. -/
theorem relation_13 : fibFusion rays = powMod n n faces ∧ fibFusion rays = half n faces := ⟨rfl, rfl⟩
