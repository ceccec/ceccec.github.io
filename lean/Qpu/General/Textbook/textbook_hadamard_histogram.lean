
/-- a histogram partitions the shots: those reading 1 and those not reading 1 make all the shots (207 + 193 = 400 for the Hadamard). From Mathlib's `Finset.card_filter_add_card_filter_not` (examples: circuit-hadamard-sampled) -/
theorem textbook_hadamard_histogram {Shot : Type} (shots : Finset Shot) (reads : Shot → Bool) :
  (shots.filter (fun s => reads s = true)).card + (shots.filter (fun s => ¬ reads s = true)).card = shots.card :=
  Finset.card_filter_add_card_filter_not _
