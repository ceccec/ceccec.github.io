import Qpu.General.Textbook.textbook_session_partition

/-- textbook_session_partition reflected by its shape (examples: leads-session) -/
@[reflection] theorem textbook_session_partition_reflected {α : Type*} (directives : Finset α) (cls : α → Fin 4) : (∑ j : Fin 4, (directives.filter (fun x => cls x = j)).card) = (directives.card) := Eq.symm (textbook_session_partition directives cls)
