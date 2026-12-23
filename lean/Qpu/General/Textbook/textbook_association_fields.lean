import Qpu.General.MlDsa.k

/-- when each association type is answered by one field kind, the types number the sum over the kinds of the types each kind answers (5 by a relationship, 4 by a join, 1 by a type select: 10). From Mathlib's `Finset.card_eq_sum_card_fiberwise` (examples: rails-associations-overview, rails-associations-types, rails-associations-choosing, rails-associations-advanced, rails-associations-sti, rails-associations-delegated, rails-associations-tips, rails-associations-references) -/
theorem textbook_association_fields {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : s.card = ∑ k ∈ t, (s.filter (fun x => f x = k)).card :=
  Finset.card_eq_sum_card_fiberwise (fun x hx => h x hx)
