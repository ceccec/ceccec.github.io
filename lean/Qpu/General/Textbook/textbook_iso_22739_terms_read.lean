
/-- when the terms read, cut and unread make the total and none is cut or unread, every term is read (99 of 99). From Mathlib's `add_zero` (examples: verify-iso-22739-terms-read) -/
theorem textbook_iso_22739_terms_read (read cut unread total : Nat) (h : read + cut + unread = total) (hc : cut = 0) (hu : unread = 0) : read = total := by
  rw [hc, hu, add_zero, add_zero] at h; exact h
