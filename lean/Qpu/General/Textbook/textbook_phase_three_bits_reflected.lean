import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_phase_three_bits

/-- textbook_phase_three_bits reflected by its shape (examples: algorithm-phase-estimation) -/
@[reflection] theorem textbook_phase_three_bits_reflected (n : ℕ) : (2 ^ n) = (Fintype.card (Fin n → Bool)) := Eq.symm (textbook_phase_three_bits n)
