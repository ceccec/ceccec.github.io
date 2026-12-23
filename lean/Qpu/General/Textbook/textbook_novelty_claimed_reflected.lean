import Qpu.General.Textbook.textbook_novelty_claimed

/-- textbook_novelty_claimed reflected by its shape (examples: compete-novelty) -/
@[reflection] theorem textbook_novelty_claimed_reflected {α : Type*} (s : Finset α) (prior : α → Nat) : (s.card) = ((s.filter fun a => prior a = 0).card + (s.filter fun a => ¬ prior a = 0).card) := Eq.symm (textbook_novelty_claimed s prior)
