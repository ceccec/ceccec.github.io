import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_compete_knows

/-- textbook_compete_knows reflected by its shape (examples: compete-rules) -/
@[reflection] theorem textbook_compete_knows_reflected (c t : Nat) (hc : 0 < c) (ht : 0 < t) (σ : Nat) (hσ0 : (c * t) ≤ σ) : σ - (c * t) < σ - (0) := Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_compete_knows c t hc ht) hσ0) (textbook_compete_knows c t hc ht)
