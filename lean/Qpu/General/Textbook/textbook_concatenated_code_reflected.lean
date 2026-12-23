import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_concatenated_code

/-- textbook_concatenated_code reflected by its shape (examples: ftqc-all) -/
@[reflection] theorem textbook_concatenated_code_reflected (n₁ n₂ : Nat) : (n₁ * n₂) = (Fintype.card (Fin n₁ × Fin n₂)) := Eq.symm (textbook_concatenated_code n₁ n₂)
