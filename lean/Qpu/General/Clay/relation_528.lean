import Qpu.General.AesGcm
import Qpu.General.Combinatorics.triangular
import Qpu.Processing.Qft.qftGates

/-- Combinatorics, Qft meet at 528. -/
theorem relation_528 : triangular bits = qftGates bits := rfl
