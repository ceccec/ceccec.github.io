import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_postings_parity

/-- textbook_postings_parity reflected by its shape (examples: stripe-journal-parity, stripe-ledger-sides, stripe-ledger) -/
@[reflection] theorem textbook_postings_parity_reflected (d c : Nat) : (d = c) ↔ (d - c + (c - d) = 0) := Iff.symm (textbook_postings_parity d c)
