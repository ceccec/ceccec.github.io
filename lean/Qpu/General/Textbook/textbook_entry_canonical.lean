import Qpu.General.Lattice.n

/-- a document of n keys can be written in n! key orders, the permutations of its keys, the writes canonicalText folds into one entry. From Mathlib's `Fintype.card_perm` and `Fintype.card_fin` (examples: mongo-insert-canonical) -/
theorem textbook_entry_canonical (n : Nat) : Fintype.card (Equiv.Perm (Fin n)) = n.factorial := by
  rw [Fintype.card_perm, Fintype.card_fin]
