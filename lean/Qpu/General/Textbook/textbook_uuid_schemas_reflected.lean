import Qpu.General.Textbook.textbook_uuid_schemas

/-- textbook_uuid_schemas reflected by its shape (examples: algorithm-factor-test-integer) -/
@[reflection] theorem textbook_uuid_schemas_reflected {α : Type*} (layouts : Finset α) (versioned : α → Prop) [DecidablePred versioned] : (layouts.card) = ((layouts.filter versioned).card + (layouts.filter (fun x => ¬ versioned x)).card) := Eq.symm (textbook_uuid_schemas layouts versioned)
