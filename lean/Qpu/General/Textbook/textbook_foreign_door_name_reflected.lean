import Qpu.General.Textbook.textbook_foreign_door_name

/-- textbook_foreign_door_name reflected by its shape, equality (examples: extend-call-served) -/
@[reflection] theorem textbook_foreign_door_name_reflected (σ : Nat) : σ - (55) = σ - (23 + 1 + 31) := congrArg (σ - ·) (Eq.symm (textbook_foreign_door_name))
