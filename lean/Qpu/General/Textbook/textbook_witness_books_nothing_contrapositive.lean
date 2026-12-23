import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_witness_books_nothing

/-- the contrapositive of textbook_witness_books_nothing (examples: stripe-mint-witnesses, stripe-idea-contribution, stripe-royalty-escrow, verify-witnesses-merge) -/
@[reflection] theorem textbook_witness_books_nothing_contrapositive (n p m c k : Nat) : ¬ (k + m + c = n ∧ k ≤ n - m - c) → ¬ ((p + m + c = n) ∧ (k = p)) := fun hc hh => hc (textbook_witness_books_nothing n p m c k hh.1 hh.2)
