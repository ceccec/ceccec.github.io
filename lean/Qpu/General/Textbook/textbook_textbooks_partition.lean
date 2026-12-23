import Qpu.General.MachineLearning.FederatedLearning.outside

/-- every open textbook is reached by a theorem, a lead of the domain, or outside it, so removing the outside and the domain ones leaves the routed: r + d + o − o − d = r. From Mathlib's `add_tsub_cancel_right`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` (examples: leads-sources-judged) -/
theorem textbook_textbooks_partition (routed domain outside : Nat) : routed + domain + outside - outside - domain = routed := by
  rw [add_tsub_cancel_right, add_tsub_cancel_right]
