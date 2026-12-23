
/-- runSession: every directive lands in exactly one of four classes, so the directives read are the sum of the four class counts. From Mathlib's `Finset.card_eq_sum_card_fiberwise` and `Finset.mem_univ` (examples: leads-session) -/
theorem textbook_session_partition {α : Type*} (directives : Finset α) (cls : α → Fin 4) : directives.card = ∑ j : Fin 4, (directives.filter (fun x => cls x = j)).card :=
  Finset.card_eq_sum_card_fiberwise (fun x _ => Finset.mem_univ (cls x))
