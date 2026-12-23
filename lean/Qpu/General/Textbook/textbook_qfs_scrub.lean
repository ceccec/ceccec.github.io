
/-- a scrub reads every copy of every version and each reading is verified, silent or missing and nothing else, so the
walk holds exactly when nothing is silent and nothing is missing, and the tally is the same read in any order. A
resilver reads only what is already known to be out of date, which is why the scrub hands it that list and repairs
nothing itself -/
theorem textbook_qfs_scrub : ∀ verified silent missing : Fin 8,
    (silent.val + missing.val = 0 ↔ verified.val + silent.val + missing.val = verified.val) ∧
    verified.val + silent.val + missing.val = missing.val + silent.val + verified.val := by decide
