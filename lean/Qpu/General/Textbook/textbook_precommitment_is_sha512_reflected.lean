import Qpu.General.Textbook.textbook_precommitment_is_sha512

/-- textbook_precommitment_is_sha512 reflected by its shape (examples: none yet) -/
@[reflection] theorem textbook_precommitment_is_sha512_reflected {α β : Type*} (hash : α → β) (committed revealed : α) (h : hash revealed ≠ hash committed) : (committed) ≠ (revealed) := Ne.symm (textbook_precommitment_is_sha512 hash committed revealed h)
