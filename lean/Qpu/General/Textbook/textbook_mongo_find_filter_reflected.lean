import Qpu.General.Textbook.textbook_mongo_find_filter

/-- textbook_mongo_find_filter reflected by its shape (examples: mongo-find) -/
@[reflection] theorem textbook_mongo_find_filter_reflected {α : Type*} (scanned : Finset α) (hit : α → Prop) [DecidablePred hit] : (scanned.card) = ((scanned.filter hit).card + (scanned.filter (fun x => ¬ hit x)).card) := Eq.symm (textbook_mongo_find_filter scanned hit)
