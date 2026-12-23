import Qpu.General.Release.clayProved
import Qpu.General.Release.releaseHolds

/-- Today the count alone decides the release, whichever way the factoring goes, so the verdict needs no factoring to be read. -/
theorem the_release_is_decided_by_the_count_alone :
    ∀ factored : Bool, releaseHolds factored clayProved = false := by decide +kernel
