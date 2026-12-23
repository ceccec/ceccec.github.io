
/-- covered and missing stores make the whole, so with none missing the covered are all of them. From Mathlib's `add_zero` (examples: raid-bit-zero-verify) -/
theorem textbook_raid_no_missing_store (covered missing total : Nat) (h : covered + missing = total) (h0 : missing = 0) : covered = total := by
  rw [← h, h0, add_zero]
