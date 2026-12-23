import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_superposition_direction

/-- textbook_superposition_direction reflected by its shape (examples: algorithm-superposition-direction, circuit-superposition-direction, echo-superposition-direction, verify-witness-direction) -/
@[reflection] theorem textbook_superposition_direction_reflected {G : Type} [AddCommGroup G] (r n m : G) : ((n) = (r + (n - r))) ∧ ((-(n - r)) = (r - n)) ∧ ((m - r) = ((n - r) + (m - n))) ∧ ((0) = (r - r)) := ⟨Eq.symm (textbook_superposition_direction r n m).1, Eq.symm (textbook_superposition_direction r n m).2.1, Eq.symm (textbook_superposition_direction r n m).2.2.1, Eq.symm (textbook_superposition_direction r n m).2.2.2⟩
