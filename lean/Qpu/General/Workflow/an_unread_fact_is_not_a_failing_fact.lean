import Qpu.General.Workflow.aFailingFact
import Qpu.General.Workflow.unreadFact

theorem an_unread_fact_is_not_a_failing_fact : unreadFact ≠ aFailingFact := by decide +kernel
