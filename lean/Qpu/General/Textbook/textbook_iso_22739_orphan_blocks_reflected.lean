import Qpu.General.Textbook.textbook_iso_22739_orphan_blocks

/-- textbook_iso_22739_orphan_blocks reflected by its shape (examples: verify-iso-22739-terms-read) -/
@[reflection] theorem textbook_iso_22739_orphan_blocks_reflected (confirmed orphans : ℕ) (h : orphans ≤ confirmed) : (confirmed) = ((confirmed - orphans) + orphans) := Eq.symm (textbook_iso_22739_orphan_blocks confirmed orphans h)
