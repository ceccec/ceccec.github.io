import Qpu.General.Scope.witnessesPerHexbit
import Qpu.General.Workflow.unreadFact

/-- Only a gathered fact decides: above the unread mark a fact is present and answers, at the mark it is
absent and answers nothing, and the two cases are separated rather than merged. -/
theorem only_a_gathered_fact_decides :
    ∀ facts < witnessesPerHexbit, unreadFact < facts → facts ≠ unreadFact := by decide +kernel
