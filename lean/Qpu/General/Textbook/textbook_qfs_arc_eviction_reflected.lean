import Qpu.General.Textbook.textbook_qfs_arc_eviction

/-- textbook_qfs_arc_eviction reflected by its shape -/
@[reflection] theorem textbook_qfs_arc_eviction_reflected (ghostRecent ghostFrequent : Bool) :
    (¬(ghostRecent = false ∧ ghostFrequent = false)) ↔ ((ghostRecent || ghostFrequent) = true) :=
  Iff.symm (textbook_qfs_arc_eviction ghostRecent ghostFrequent)
