import Qpu.General.AesGcm
import Qpu.General.Combinatorics.factorial
import Qpu.General.Koblitz.powMod
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed
import Qpu.Processing.Clifford.cliffordOrder

/-- Clifford, Combinatorics, Qaoa, Shor meet at 24. -/
theorem relation_24 : powMod faces n bits = cliffordOrder seed ∧ powMod faces n bits = factorial hexbit := ⟨rfl, rfl⟩
