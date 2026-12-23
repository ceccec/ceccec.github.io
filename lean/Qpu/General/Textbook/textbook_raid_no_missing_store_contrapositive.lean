import Qpu.General.Textbook.textbook_raid_no_missing_store

/-- the contrapositive of textbook_raid_no_missing_store (examples: raid-bit-zero-verify) -/
@[reflection] theorem textbook_raid_no_missing_store_contrapositive (covered missing total : Nat) : ¬ (covered = total) → ¬ ((covered + missing = total) ∧ (missing = 0)) := fun hc hh => hc (textbook_raid_no_missing_store covered missing total hh.1 hh.2)
