import Qpu.General.Textbook.textbook_iso_22739_terms_read

/-- the contrapositive of textbook_iso_22739_terms_read (examples: verify-iso-22739-terms-read) -/
@[reflection] theorem textbook_iso_22739_terms_read_contrapositive (read cut unread total : Nat) : ¬ (read = total) → ¬ ((read + cut + unread = total) ∧ (cut = 0) ∧ (unread = 0)) := fun hc hh => hc (textbook_iso_22739_terms_read read cut unread total hh.1 hh.2.1 hh.2.2)
