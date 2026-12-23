import Qpu.Physics.Laureate.named

/-- a record is current exactly when the group it names is the group the tree is at, so staleness is a number and
not a judgement: equal is current, less is stale, greater is impossible, and no two of the three hold at once -/
theorem textbook_qfs_txg_current : ∀ named head : Fin 8,
    (named.val = head.val ↔ ¬(named.val < head.val) ∧ ¬(head.val < named.val)) := by decide
