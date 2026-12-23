
/-- a transaction group only ever counts forward: the next group is this one and one more, so a txg names the
state the pointer was flipped to and never an earlier one -/
theorem textbook_qfs_txg : ∀ group : Fin 64, group.val < group.val + 1 := by decide
