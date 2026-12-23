import Qpu.General.Octave.c

/-- a journal entry is balanced exactly when its syndrome is zero: the distance (d − c) + (c − d) of the debits and the credits on the naturals is zero iff d = c, a parity check like a stabilizer's +1. From Mathlib's `Nat.eq_of_dist_eq_zero` and `Nat.dist_eq_zero` (examples: stripe-journal-parity, stripe-ledger-sides, stripe-ledger) -/
theorem textbook_postings_parity (d c : Nat) : d - c + (c - d) = 0 ↔ d = c :=
  ⟨Nat.eq_of_dist_eq_zero, Nat.dist_eq_zero⟩
