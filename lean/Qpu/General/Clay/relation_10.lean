import Qpu.General.Combinatorics.triangular
import Qpu.General.Lattice.hexbit
import Qpu.Processing.Qft.qftGates

/-- Combinatorics, Mint, Qaoa, Qft, Shor meet at 10. -/
theorem relation_10 : triangular hexbit = qftGates hexbit := rfl
