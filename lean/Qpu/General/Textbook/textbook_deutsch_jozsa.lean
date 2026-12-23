
/-- on a balanced Boolean function, true and false equally often, the signs (−1)^f(x) cancel, so after one query the all-zero outcome has amplitude zero, which a constant function never gives. From Mathlib's `Finset.sum_ite`, `Finset.sum_const`, `smul_neg` and `neg_add_cancel` (examples: algorithm-deutsch-jozsa) -/
theorem textbook_deutsch_jozsa {α : Type} [Fintype α] (f : α → Bool) (h : (Finset.univ.filter (fun x => f x = true)).card = (Finset.univ.filter (fun x => ¬ f x = true)).card) : ∑ x, (if f x = true then (-1 : ℤ) else 1) = 0 := by
  rw [Finset.sum_ite, Finset.sum_const, Finset.sum_const, h, smul_neg, neg_add_cancel]
