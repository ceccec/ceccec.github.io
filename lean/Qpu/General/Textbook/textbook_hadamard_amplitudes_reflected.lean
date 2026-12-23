import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_hadamard_amplitudes

/-- textbook_hadamard_amplitudes reflected by its shape (examples: circuit-hadamard-amplitudes) -/
@[reflection] theorem textbook_hadamard_amplitudes_reflected (n : ℕ) (hn : n ≠ 0) : (1) = (∑ _i ∈ Finset.range n, (1 / Real.sqrt n) ^ 2) := Eq.symm (textbook_hadamard_amplitudes n hn)
