import Qpu.General.Advantage.Receipt
import Qpu.General.Textbook.textbook_receipts_partitioned
import Qpu.Physics.Laureate.holds

/-- textbook_receipts_partitioned reflected by its shape (examples: seal-receipts) -/
@[reflection] theorem textbook_receipts_partitioned_reflected {Receipt : Type} [DecidableEq Receipt] (receipts holds : Finset Receipt) (h : holds ⊆ receipts) : (receipts.card - holds.card) = ((receipts \ holds).card) := Eq.symm (textbook_receipts_partitioned receipts holds h)
