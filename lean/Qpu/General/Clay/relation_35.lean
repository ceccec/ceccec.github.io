import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.Lattice.rays
import Qpu.Processing.Magic

/-- Combinatorics, Magic, Mint, Qaoa meet at 35. -/
theorem relation_35 : magicCubic = choose rays n ∧ magicCubic = choose rays hexbit := ⟨rfl, rfl⟩
