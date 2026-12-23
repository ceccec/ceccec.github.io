import Qpu.General.Advantage.Receipt
import Qpu.Physics.Laureate.holds

/-- a changed fold partitions the recorded receipts into those that hold and the invalidated (stale or wrong), so the invalidated are the receipts less those that hold (3 − 1 = 2 on quintessay-payload's receipts). From Mathlib's `Finset.card_sdiff_of_subset` (examples: seal-receipts) -/
theorem textbook_receipts_partitioned {Receipt : Type} [DecidableEq Receipt] (receipts holds : Finset Receipt) (h : holds ⊆ receipts) :
  (receipts \ holds).card = receipts.card - holds.card := Finset.card_sdiff_of_subset h
