import Qpu.General.Textbook.textbook_raid_no_missing_store

/-- textbook_raid_no_missing_store reflected by its shape (examples: raid-bit-zero-verify) -/
@[reflection] theorem textbook_raid_no_missing_store_reflected (covered missing total : Nat) (h : covered + missing = total) (h0 : missing = 0) (σ : Nat) : σ - (total) = σ - (covered) := congrArg (σ - ·) (Eq.symm (textbook_raid_no_missing_store covered missing total h h0))
