import Qpu.General.MlDsa.k

/-- leads grouped by kind number the sum over the kinds of each kind's leads (workflow, branch, tag, release, Zenodo, workspace, npm: 3 + 3 + 3 + 2 + 1 + 1 + 1 = 14). From Mathlib's `Fintype.card_sigma` (examples: repository-watch) -/
theorem textbook_repository_watch_leads {Kind : Type} [Fintype Kind] (Lead : Kind → Type) [∀ k, Fintype (Lead k)] :
  Fintype.card (Σ k, Lead k) = ∑ k, Fintype.card (Lead k) := Fintype.card_sigma
