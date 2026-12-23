import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.Lattice.coins
import Qpu.General.Lattice.faces
import Qpu.General.Lattice.n
import Qpu.Processing.Galois.glProd

/-- Galois, Qaoa meet at 42. -/
theorem relation_42 : glProd n coins = qaoaZz n faces ∧ glProd n coins = qaoaZz faces n := ⟨rfl, rfl⟩
