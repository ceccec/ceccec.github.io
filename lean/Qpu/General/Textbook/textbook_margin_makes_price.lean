
/-- the margin and the provider's cost make the price: price − cost + cost = price when cost ≤ price. From Mathlib's `tsub_add_cancel_of_le`, through the instances `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: stripe-margins) -/
theorem textbook_margin_makes_price (price cost : Nat) (h : cost ≤ price) : price - cost + cost = price := tsub_add_cancel_of_le h
