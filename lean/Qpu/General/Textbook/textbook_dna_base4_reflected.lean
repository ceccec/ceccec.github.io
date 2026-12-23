import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_dna_base4

/-- textbook_dna_base4 reflected by its shape (examples: fold-dna, fold-dna-decode) -/
@[reflection] theorem textbook_dna_base4_reflected (m n : Nat) (x : Fin m × Fin n) : ((x) = (finProdFinEquiv.symm (finProdFinEquiv x))) ∧ ((x.2 + n * x.1) = (((finProdFinEquiv x : Fin (m * n)) : Nat))) := ⟨Eq.symm (textbook_dna_base4 m n x).1, Eq.symm (textbook_dna_base4 m n x).2⟩
