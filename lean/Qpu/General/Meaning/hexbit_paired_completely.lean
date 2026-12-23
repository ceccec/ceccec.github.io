import Qpu.General.Combinatorics.choose
import Qpu.General.Lattice.hexbit

/-- The hexbit paired completely: its 4 qubits form 6 pairs and 4 trinities, each trinity holds 3 pairs, and each pair
lies in exactly 2 trinities. The trinities use every pair of the hexbit, each one equally. -/
theorem hexbit_paired_completely :
    hexbit = 4 ∧ choose hexbit 2 = 6 ∧ choose hexbit 3 = 4 ∧ choose hexbit 3 * choose 3 2 = 2 * choose hexbit 2 := by
  decide
