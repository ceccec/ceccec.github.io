import Qpu.General.MlDsa.k

/-- when every textbook theorem falls in one class, the classes count the total: the theorems number the sum over the classes of the theorems in each. From Mathlib's `Finset.card_eq_sum_card_fiberwise` (examples: textbook-particles, textbook-particles-control) -/
theorem textbook_particles_classes {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : s.card = ∑ k ∈ t, (s.filter (fun x => f x = k)).card :=
  Finset.card_eq_sum_card_fiberwise (fun x hx => h x hx)
