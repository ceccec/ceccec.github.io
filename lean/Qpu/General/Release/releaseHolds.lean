import Qpu.General.Release.clayProblems


/-- A release holds only when both conditions hold at once: the integer factored and every problem proved. -/
def releaseHolds (factored : Bool) (proved : Nat) : Bool := factored && proved == clayProblems
