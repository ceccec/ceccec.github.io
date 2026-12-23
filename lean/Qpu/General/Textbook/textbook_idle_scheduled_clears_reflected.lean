import Qpu.General.Textbook.textbook_idle_scheduled_clears
import Qpu.Physics.HilbertSpace.i

/-- textbook_idle_scheduled_clears reflected by its shape (examples: repository-idle-scheduled) -/
@[reflection] theorem textbook_idle_scheduled_clears_reflected (i r : ℕ) : (r - i) = (r - min i r) := Eq.symm (textbook_idle_scheduled_clears i r)
