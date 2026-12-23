import Qpu.General.MlDsa.k

/-- listDeclarations sorts declarations into k kinds, so the declarations are the sum of the kinds' counts (2 + 2 + 1 + 1 = 6). From Mathlib's `Finset.card_eq_sum_card_fiberwise` and `Finset.mem_univ` (examples: audit-declarations) -/
theorem textbook_shared_verbs {α : Type*} {k : ℕ} (decls : Finset α) (kind : α → Fin k) : decls.card = ∑ j : Fin k, (decls.filter (fun x => kind x = j)).card :=
  Finset.card_eq_sum_card_fiberwise (fun x _ => Finset.mem_univ (kind x))
