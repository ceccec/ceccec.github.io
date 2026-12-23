import Qpu.General.Textbook.textbook_iso_22739_hash_function

/-- textbook_iso_22739_hash_function reflected by its shape, equality (examples: verify-iso-22739-terms-read) -/
@[reflection] theorem textbook_iso_22739_hash_function_reflected (σ : Nat) : σ - (3) = σ - (1 + 1 + 1) := congrArg (σ - ·) (Eq.symm (textbook_iso_22739_hash_function))
