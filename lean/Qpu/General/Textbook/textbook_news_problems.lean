import Qpu.General.Movie.served

/-- matchNews decides each item served, impossible or unknown, so the items less the impossible and the unknown are the served. From Mathlib's `add_right_comm`, `add_tsub_cancel_right`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: match-news) -/
theorem textbook_news_problems (served impossible unknown total : ℕ) (h : served + impossible + unknown = total) : total - impossible - unknown = served := by
  rw [← h, add_right_comm, add_tsub_cancel_right, add_tsub_cancel_right]
