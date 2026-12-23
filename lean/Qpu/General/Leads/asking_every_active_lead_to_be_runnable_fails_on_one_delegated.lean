import Qpu.General.Lattice.seed
import Qpu.General.Leads.runnableLeads
import Qpu.General.Scope.witnessesPerHexbit

/-- The gate that asked for every active lead to be runnable: false the moment one lead is delegated, which is why it could not hold. -/
theorem asking_every_active_lead_to_be_runnable_fails_on_one_delegated :
    ∀ active < witnessesPerHexbit, ∀ delegated ≤ active,
      seed ≤ delegated → ¬ runnableLeads active delegated = active := by
  decide +kernel
