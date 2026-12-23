import Qpu.General.MachineLearning.FederatedLearning.outside
import Qpu.General.Textbook.textbook_textbooks_partition

/-- textbook_textbooks_partition reflected by its shape (examples: leads-sources-judged) -/
@[reflection] theorem textbook_textbooks_partition_reflected (routed domain outside : Nat) (σ : Nat) : σ - (routed) = σ - (routed + domain + outside - outside - domain) := congrArg (σ - ·) (Eq.symm (textbook_textbooks_partition routed domain outside))
