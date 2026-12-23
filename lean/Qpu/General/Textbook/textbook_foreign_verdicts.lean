import Qpu.General.MlDsa.k

/-- when each foreign word maps to one verdict of this tree, the words number the sum over the verdicts of the words mapped to each (2 served, 1 impossible, 3 unknown: 6). From Mathlib's `Finset.card_eq_sum_card_fiberwise` (examples: match-foreign-verdict) -/
theorem textbook_foreign_verdicts {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : s.card = ∑ k ∈ t, (s.filter (fun x => f x = k)).card :=
  Finset.card_eq_sum_card_fiberwise (fun x hx => h x hx)
