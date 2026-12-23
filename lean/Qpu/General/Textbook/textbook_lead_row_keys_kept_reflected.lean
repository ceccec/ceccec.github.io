import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_lead_row_keys_kept

/-- textbook_lead_row_keys_kept reflected by its shape (examples: textbook-leads-index-keeps-run) -/
@[reflection] theorem textbook_lead_row_keys_kept_reflected {α : Type*} (listed : List α) (carried : α → Bool) (k : α) : (k ∈ listed ∧ carried k = true) ↔ (k ∈ listed.filter carried) := Iff.symm (textbook_lead_row_keys_kept listed carried k)
