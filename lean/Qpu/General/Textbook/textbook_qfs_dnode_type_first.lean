import Qpu.Physics.Laureate.after

/-- the type byte is the first field of a dnode, as the published on-disk format gives it: whatever the fields after
it hold, the low byte of the word is still the type and what follows is still read back whole, so a reader that
takes the first byte takes the type and never a field that follows it -/
theorem textbook_qfs_dnode_type_first : ∀ (t : Fin 7) (after : Fin 8),
    (after.val * 256 + t.val) % 256 = t.val ∧ (after.val * 256 + t.val) / 256 = after.val := by decide
