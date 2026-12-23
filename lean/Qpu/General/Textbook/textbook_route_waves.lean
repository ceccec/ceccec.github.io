import Qpu.General.Sha3.b

/-- items run at once last as long as the longest, never longer than one after another: max a b ≤ a + b. From Mathlib's `max_le_add_of_nonneg`, through the instances `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `covariant_swap_add_of_covariant_add` (examples: leads-session-route) -/
theorem textbook_route_waves (a b : Nat) : max a b ≤ a + b := max_le_add_of_nonneg (Nat.zero_le a) (Nat.zero_le b)
