import Qpu.General.MlDsa.k

/-- when each lead judged gets one verdict, the leads number the sum over the verdicts of the leads given each (0 served, 2 impossible, 0 unknown: 2). From Mathlib's `Finset.card_eq_sum_card_fiberwise` (examples: imagine-two) -/
theorem textbook_imagine_verdicts {ι κ : Type} [DecidableEq κ] (f : ι → κ) (s : Finset ι) (t : Finset κ) (h : ∀ x ∈ s, f x ∈ t) : s.card = ∑ k ∈ t, (s.filter (fun x => f x = k)).card :=
  Finset.card_eq_sum_card_fiberwise (fun x hx => h x hx)
