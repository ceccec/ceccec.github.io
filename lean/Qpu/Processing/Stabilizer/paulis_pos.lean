import Qpu.General.Lattice.mintOf_pos
import Qpu.Processing.Stabilizer.paulis

/-- The phased Pauli group is nonempty, for every nn. -/
theorem paulis_pos (nn : Nat) : 0 < paulis nn := mintOf_pos _
