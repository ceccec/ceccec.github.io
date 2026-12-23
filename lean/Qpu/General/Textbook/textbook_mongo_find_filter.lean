
/-- a find over the scanned documents: those matching the filter and those not partition the scan (one of three matches qubits ≥ 60 with the tag processor). From Mathlib's `Finset.card_filter_add_card_filter_not` (examples: mongo-find) -/
theorem textbook_mongo_find_filter {α : Type*} (scanned : Finset α) (hit : α → Prop) [DecidablePred hit] : (scanned.filter hit).card + (scanned.filter (fun x => ¬ hit x)).card = scanned.card :=
  Finset.card_filter_add_card_filter_not hit
