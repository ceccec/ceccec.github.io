import Qpu.General.Leads.runnableLeads
import Qpu.General.Scope.witnessesPerHexbit

/-- Splitting the active leads into the two lists loses none, whatever the split: the part held back and the part left sum to the whole. -/
theorem the_two_lead_lists_account_for_every_active_lead :
    ∀ active < witnessesPerHexbit, ∀ delegated ≤ active,
      runnableLeads active delegated + delegated = active := by
  decide +kernel
