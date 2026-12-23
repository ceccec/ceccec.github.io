import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.Processing.Galois.glProd
import Qpu.Processing.Magic
import Qpu.Processing.Qft.qftDepth

/-- Combinatorics, Galois, Magic, Qaoa, Qft, Stabilizer, Surfacecode meet at 15. -/
theorem relation_15 : magicBlock = glProd hexbit seed ∧ magicBlock = qftDepth vertices := ⟨rfl, rfl⟩
