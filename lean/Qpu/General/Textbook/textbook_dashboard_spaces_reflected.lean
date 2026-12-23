import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_dashboard_spaces
import Qpu.Physics.HilbertSpace.i

/-- textbook_dashboard_spaces reflected by its shape (examples: dashboard-index) -/
@[reflection] theorem textbook_dashboard_spaces_reflected (k : Nat) (f : Fin k → Nat) : (∏ i, f i) = (Fintype.card ((i : Fin k) → Fin (f i))) := Eq.symm (textbook_dashboard_spaces k f)
