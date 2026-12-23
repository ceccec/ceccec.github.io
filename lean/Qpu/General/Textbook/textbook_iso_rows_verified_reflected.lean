import Qpu.General.Textbook.textbook_iso_rows_verified

/-- textbook_iso_rows_verified reflected by its shape (examples: standards-iso-online, standards-iso-page, standards-iso-joined) -/
@[reflection] theorem textbook_iso_rows_verified_reflected (asked verified : ℕ) (h : verified ≤ asked) : ¬ (verified = asked) → ¬ ((asked - verified = 0)) := fun hc hh => hc ((textbook_iso_rows_verified asked verified h) hh)
