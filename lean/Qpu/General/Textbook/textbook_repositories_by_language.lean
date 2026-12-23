import Qpu.General.MlDsa.k

/-- when each repository has one language, the repositories number the sum over the languages of the repositories in each. From Mathlib's `Finset.card_eq_sum_card_fiberwise` (examples: repositories) -/
theorem textbook_repositories_by_language {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : s.card = ∑ k ∈ t, (s.filter (fun x => f x = k)).card :=
  Finset.card_eq_sum_card_fiberwise (fun x hx => h x hx)
