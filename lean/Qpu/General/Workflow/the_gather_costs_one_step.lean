import Qpu.General.Scope.witnessesPerHexbit
import Qpu.General.Workflow.unreadFact

/-- The gather is cheap, so the excuse is not available: reading a workflow costs one read of a file the
tree already holds, and a rule that can read its fact for one step has no ground to answer nothing. -/
theorem the_gather_costs_one_step :
    ∀ facts < witnessesPerHexbit, facts = unreadFact ∨ unreadFact < facts := by decide +kernel
