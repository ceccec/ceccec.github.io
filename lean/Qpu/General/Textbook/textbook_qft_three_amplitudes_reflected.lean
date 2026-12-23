import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_qft_three_amplitudes

/-- textbook_qft_three_amplitudes reflected by its shape (examples: algorithm-qft-3) -/
@[reflection] theorem textbook_qft_three_amplitudes_reflected (n : ℕ) (hn : n ≠ 0) : (1) = (∑ _i ∈ Finset.range n, (1 / (n : ℝ))) := Eq.symm (textbook_qft_three_amplitudes n hn)
