import Qpu.General.Textbook.textbook_hadamard_histogram

/-- textbook_hadamard_histogram reflected by its shape (examples: circuit-hadamard-sampled) -/
@[reflection] theorem textbook_hadamard_histogram_reflected {Shot : Type} (shots : Finset Shot) (reads : Shot → Bool) : (shots.card) = ((shots.filter (fun s => reads s = true)).card + (shots.filter (fun s => ¬ reads s = true)).card) := Eq.symm (textbook_hadamard_histogram shots reads)
