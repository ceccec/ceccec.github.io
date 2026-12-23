import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_lead_cells
import Qpu.Physics.HilbertSpace.i

/-- textbook_lead_cells reflected by its shape (examples: leads-combinations) -/
@[reflection] theorem textbook_lead_cells_reflected (a b : ℕ) (i : Fin (a * b)) : (i) = (finProdFinEquiv (i.divNat, i.modNat)) := Eq.symm (textbook_lead_cells a b i)
