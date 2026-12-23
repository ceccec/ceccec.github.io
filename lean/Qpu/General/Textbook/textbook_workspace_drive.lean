
/-- a field-for-field correspondence both ways is an equivalence, so a document mapped to a Drive File and back is the document. From Mathlib's `Equiv.symm_apply_apply` (examples: google-workspace-drive, google-workspace-drive-answers) -/
theorem textbook_workspace_drive {α β : Type} (e : α ≃ β) (x : α) : e.symm (e x) = x := Equiv.symm_apply_apply e x
