import Qpu.General.Sha3.w
import Qpu.General.Textbook.textbook_qaoa_random_cut
import Qpu.Processing.QuantumProcessor.Layers.edges

/-- textbook_qaoa_random_cut reflected by its shape (examples: algorithm-qaoa) -/
@[reflection] theorem textbook_qaoa_random_cut_reflected {ι : Type*} (edges : Finset ι) (w : ι → ℚ) : ((∑ e ∈ edges, w e) * (1 / 2)) = (∑ e ∈ edges, w e * (1 / 2)) := Eq.symm (textbook_qaoa_random_cut edges w)
