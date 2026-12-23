import Qpu.General.Textbook.textbook_programs_partition

/-- the contrapositive of textbook_programs_partition (examples: audit-programs) -/
@[reflection] theorem textbook_programs_partition_contrapositive (programs files : Nat) : ¬ (programs + (files - programs) = files) → ¬ ((programs ≤ files)) := fun hc hh => hc (textbook_programs_partition programs files hh)
