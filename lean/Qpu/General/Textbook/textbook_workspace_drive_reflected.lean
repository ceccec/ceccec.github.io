import Qpu.General.Textbook.textbook_workspace_drive

/-- textbook_workspace_drive reflected by its shape (examples: google-workspace-drive, google-workspace-drive-answers) -/
@[reflection] theorem textbook_workspace_drive_reflected {α β : Type} (e : α ≃ β) (x : α) : (x) = (e.symm (e x)) := Eq.symm (textbook_workspace_drive e x)
