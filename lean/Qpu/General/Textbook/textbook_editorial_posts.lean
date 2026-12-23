
/-- when the posts and the backlog make the items, the items less the backlog are the posts. From Mathlib's `add_tsub_cancel_right`, through the instances `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: match-editorial) -/
theorem textbook_editorial_posts (posts backlog items : Nat) (h : posts + backlog = items) : items - backlog = posts := by
  rw [← h]; exact add_tsub_cancel_right posts backlog
