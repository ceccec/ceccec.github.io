import Qpu.General.Combinatorics.choose
import Qpu.General.Koblitz.powMod
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.plane
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.vertices
import Qpu.Processing.Anyon.fibFusion

/-- Anyon, Combinatorics, Mint, Qaoa, Shor meet at 21. -/
theorem relation_21 : choose rays coins = fibFusion vertices ∧ choose rays coins = powMod rays coins plane := ⟨rfl, rfl⟩
