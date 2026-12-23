import Qpu.General.Octave.visible
import Qpu.General.Textbook.textbook_penalty_visibility_harmonic

/-- textbook_penalty_visibility_harmonic reflected by its shape, implication (examples: repository-penalty-invisible, repository-penalty-visible) -/
@[reflection] theorem textbook_penalty_visibility_harmonic_reflected (visible printed : Bool) (h : printed = visible) : ¬ (visible = true) → ¬ ((printed = true)) := fun hc hh => hc ((textbook_penalty_visibility_harmonic visible printed h) hh)
