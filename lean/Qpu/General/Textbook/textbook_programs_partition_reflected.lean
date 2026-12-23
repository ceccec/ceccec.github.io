import Qpu.General.Textbook.textbook_programs_partition

/-- textbook_programs_partition reflected by its shape (examples: audit-programs) -/
@[reflection] theorem textbook_programs_partition_reflected (programs files : Nat) (h : programs ≤ files) (σ : Nat) : σ - (files) = σ - (programs + (files - programs)) := congrArg (σ - ·) (Eq.symm (textbook_programs_partition programs files h))
