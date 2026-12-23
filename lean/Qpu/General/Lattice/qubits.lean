import Qpu.General.Lattice.n
import Qpu.General.Lattice.n_eq
import Qpu.General.Lattice.vertices
import Qpu.General.Mint.mint

theorem qubits : n = 3 ∧ mint n = vertices := ⟨n_eq, rfl⟩
