import Qpu.General.MlDsa.k

/-- leadsIndex writes a key of a lead row exactly when the index lists the key and the row carries it; run is listed, so a recorded lead keeps the door it names. From Core `List.mem_filter` (examples: textbook-leads-index-keeps-run) -/
theorem textbook_lead_row_keys_kept {α : Type*} (listed : List α) (carried : α → Bool) (k : α) :
    k ∈ listed.filter carried ↔ k ∈ listed ∧ carried k = true := List.mem_filter
