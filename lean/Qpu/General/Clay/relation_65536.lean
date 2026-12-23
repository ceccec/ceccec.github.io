import Qpu.Application.Grover.groverSize
import Qpu.General.Lattice.rays
import Qpu.General.Lattice.vertices
import Qpu.Processing.Stabilizer.paulis

/-- Grover, Stabilizer meet at 65536. -/
theorem relation_65536 : groverSize vertices = paulis rays := rfl
