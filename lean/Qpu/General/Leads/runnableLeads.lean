

/-- The leads the agent may run: the active leads less the ones held back for the workflow. -/
def runnableLeads (active delegated : Nat) : Nat := active - delegated
