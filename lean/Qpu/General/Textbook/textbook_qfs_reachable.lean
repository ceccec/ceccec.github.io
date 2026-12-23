import Qpu.General.Vocabulary.corrupt

/-- a handle folder is reachable exactly when nothing is unnamed, nothing it names is missing and nothing it names
differs: the three counts fold to zero together, so one silent unnamed file is enough to refuse the whole folder -/
theorem textbook_qfs_reachable : ∀ unnamed missing corrupt : Fin 8,
    (unnamed.val + missing.val + corrupt.val = 0) ↔ (unnamed.val = 0 ∧ missing.val = 0 ∧ corrupt.val = 0) := by decide
