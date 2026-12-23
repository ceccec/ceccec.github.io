import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_workspace_sets
import Qpu.Physics.HilbertSpace.i

/-- textbook_workspace_sets reflected by its shape (examples: textbook-sets, textbook-set) -/
@[reflection] theorem textbook_workspace_sets_reflected (k : Nat) (r : Fin k → Nat) : (∏ i, r i) = (Fintype.card ((i : Fin k) → Fin (r i))) := Eq.symm (textbook_workspace_sets k r)
