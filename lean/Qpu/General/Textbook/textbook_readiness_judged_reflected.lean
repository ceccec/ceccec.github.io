import Qpu.General.Movie.served
import Qpu.General.Textbook.textbook_readiness_judged

/-- textbook_readiness_judged reflected by its shape (examples: readiness-plan) -/
@[reflection] theorem textbook_readiness_judged_reflected (served refuted trial leads : ℕ) (h : served + refuted + trial = leads) : (served + refuted) = (leads - trial) := Eq.symm (textbook_readiness_judged served refuted trial leads h)
