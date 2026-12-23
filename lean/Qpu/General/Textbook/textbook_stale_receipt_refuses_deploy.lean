import Qpu.General.Advantage.Receipt
import Qpu.Physics.Laureate.holds

/-- a deploy waits on every receipt: the invalidated receipts are the recorded less those that hold, and when fewer hold than were recorded at least one is invalidated, enough to refuse (2 − 1 = 1). From Mathlib's `Finset.card_sdiff_of_subset`, `tsub_pos_of_lt`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub` (examples: repository-predeploy-receipts) -/
theorem textbook_stale_receipt_refuses_deploy {Receipt : Type} [DecidableEq Receipt] (receipts holds : Finset Receipt) (h : holds ⊆ receipts)
  (hlt : holds.card < receipts.card) : (receipts \ holds).card = receipts.card - holds.card ∧ 0 < (receipts \ holds).card := by
  rw [Finset.card_sdiff_of_subset h]
  exact ⟨rfl, tsub_pos_of_lt hlt⟩
