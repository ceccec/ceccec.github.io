import Qpu.General.Textbook.textbook_deutsch_jozsa

/-- textbook_deutsch_jozsa reflected by its shape (examples: algorithm-deutsch-jozsa) -/
@[reflection] theorem textbook_deutsch_jozsa_reflected {α : Type} [Fintype α] (f : α → Bool) (h : (Finset.univ.filter (fun x => f x = true)).card = (Finset.univ.filter (fun x => ¬ f x = true)).card) : (0) = (∑ x, (if f x = true then (-1 : ℤ) else 1)) := Eq.symm (textbook_deutsch_jozsa f h)
