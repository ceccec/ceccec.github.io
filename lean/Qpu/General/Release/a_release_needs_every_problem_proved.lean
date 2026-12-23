import Qpu.General.Release.clayProblems
import Qpu.General.Release.releaseHolds

/-- Every count short of the full one refuses the release even with the integer factored. -/
theorem a_release_needs_every_problem_proved :
    ∀ proved < clayProblems, releaseHolds true proved = false := by decide +kernel
