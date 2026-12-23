import Qpu.General.Lattice.seed
import Qpu.General.Leads.runnableLeads
import Qpu.General.Scope.witnessesPerHexbit

/-- With nothing delegated the two readings agree, so the old gate was not wrong everywhere: it was wrong exactly where the workflow holds
a lead back from the agent. -/
theorem the_two_readings_agree_only_with_nothing_delegated :
    ∀ active < witnessesPerHexbit, runnableLeads active (seed - seed) = active := by
  decide +kernel
