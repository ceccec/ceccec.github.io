import Qpu.General.Textbook.textbook_software_cirq_implemented

/-- textbook_software_cirq_implemented reflected by its shape (examples: software) -/
@[reflection] theorem textbook_software_cirq_implemented_reflected {α : Type*} (tools : Finset α) (implemented : α → Prop) [DecidablePred implemented] : (tools.card) = ((tools.filter implemented).card + (tools.filter (fun x => ¬ implemented x)).card) := Eq.symm (textbook_software_cirq_implemented tools implemented)
