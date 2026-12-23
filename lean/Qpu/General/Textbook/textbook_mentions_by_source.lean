import Qpu.General.MlDsa.k

/-- when each mention comes from one source, the mentions number the sum over the sources of the mentions from each (3 + 2 + 0 = 5). From Mathlib's `Finset.card_eq_sum_card_fiberwise` (examples: compete-mentions) -/
theorem textbook_mentions_by_source {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : s.card = ∑ k ∈ t, (s.filter (fun x => f x = k)).card :=
  Finset.card_eq_sum_card_fiberwise (fun x hx => h x hx)
