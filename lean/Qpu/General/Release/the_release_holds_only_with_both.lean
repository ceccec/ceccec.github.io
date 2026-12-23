import Qpu.General.Release.clayProblems
import Qpu.General.Release.releaseHolds

/-- Both conditions together are what a release waits on: every problem proved without the factoring still refuses. -/
theorem the_release_holds_only_with_both :
    releaseHolds true clayProblems = true ∧ releaseHolds false clayProblems = false := by decide +kernel
