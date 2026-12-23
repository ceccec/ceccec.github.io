import Qpu.General.Combinatorics.triangular
import Qpu.General.Lattice.faces
import Qpu.Processing.Qft.qftGates

/-- Combinatorics, Mint, Qaoa, Qft meet at 105. -/
theorem relation_105 : triangular faces = qftGates faces := rfl
