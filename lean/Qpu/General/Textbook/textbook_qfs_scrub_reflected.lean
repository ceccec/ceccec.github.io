import Qpu.General.Textbook.textbook_qfs_scrub

/-- textbook_qfs_scrub reflected by its shape -/
@[reflection] theorem textbook_qfs_scrub_reflected (verified silent missing : Fin 8) :
    (verified.val + silent.val + missing.val = verified.val ↔ silent.val + missing.val = 0) ∧
    (missing.val + silent.val + verified.val = verified.val + silent.val + missing.val) :=
  ⟨(textbook_qfs_scrub verified silent missing).1.symm, (textbook_qfs_scrub verified silent missing).2.symm⟩
