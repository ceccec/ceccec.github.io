import Qpu.Application.Grover.groverIters
import Qpu.Application.Qaoa.qaoaZz
import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n

/-- Grover, Qaoa, Shor meet at 12. -/
theorem relation_12 : groverIters hexbit = qaoaZz n hexbit ∧ groverIters hexbit = qaoaZz hexbit n := ⟨rfl, rfl⟩
