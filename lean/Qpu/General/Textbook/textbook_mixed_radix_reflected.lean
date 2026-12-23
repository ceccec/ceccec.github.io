import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_mixed_radix

/-- textbook_mixed_radix reflected by its shape (examples: fold-queneau, fold-rosetta, leads-scientific-domains, css-shadcn) -/
@[reflection] theorem textbook_mixed_radix_reflected (m n : ℕ) (x : Fin m × Fin n) : ((x.2 + n * x.1) = ((finProdFinEquiv x : ℕ))) ∧ ((x) = (finProdFinEquiv.symm (finProdFinEquiv x))) := ⟨Eq.symm (textbook_mixed_radix m n x).1, Eq.symm (textbook_mixed_radix m n x).2⟩
