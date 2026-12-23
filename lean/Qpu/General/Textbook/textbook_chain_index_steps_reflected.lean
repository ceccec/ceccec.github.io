import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_chain_index_steps
import Qpu.Physics.HilbertSpace.i

/-- textbook_chain_index_steps reflected by its shape (examples: ) -/
@[reflection] theorem textbook_chain_index_steps_reflected {α : Type*} [PartialOrder α] [AddCommSemigroup α] [Sub α] [OrderedSub α] [AddLeftReflectLE α] (i k : α) : (k) = (i + k - i) := Eq.symm (textbook_chain_index_steps i k)
