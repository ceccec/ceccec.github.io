import Qpu.General.Textbook.textbook_iso_22739_terms_read

/-- textbook_iso_22739_terms_read reflected by its shape (examples: verify-iso-22739-terms-read) -/
@[reflection] theorem textbook_iso_22739_terms_read_reflected (read cut unread total : Nat) (h : read + cut + unread = total) (hc : cut = 0) (hu : unread = 0) (σ : Nat) : σ - (total) = σ - (read) := congrArg (σ - ·) (Eq.symm (textbook_iso_22739_terms_read read cut unread total h hc hu))
