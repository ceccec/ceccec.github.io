import Qpu.General.Textbook.textbook_mongo_update_inc

/-- textbook_mongo_update_inc reflected by its shape, conjunction (examples: mongo-update) -/
@[reflection] theorem textbook_mongo_update_inc_reflected (σ : Nat) : (σ - (55) = σ - (54 + 1)) ∧ (σ - (2) = σ - (1 + 1)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_mongo_update_inc).1), congrArg (σ - ·) (Eq.symm (textbook_mongo_update_inc).2)⟩
