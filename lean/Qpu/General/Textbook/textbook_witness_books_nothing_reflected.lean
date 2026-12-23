import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Textbook.textbook_witness_books_nothing

/-- textbook_witness_books_nothing reflected by its shape (examples: stripe-mint-witnesses, stripe-idea-contribution, stripe-royalty-escrow, verify-witnesses-merge) -/
@[reflection] theorem textbook_witness_books_nothing_reflected (n p m c k : Nat) (h : p + m + c = n) (hk : k = p) (σ : Nat) : (σ - (n) = σ - (k + m + c)) ∧ (σ - (n - m - c) ≤ σ - (k)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_witness_books_nothing n p m c k h hk).1), Nat.sub_le_sub_left (textbook_witness_books_nothing n p m c k h hk).2 σ⟩
