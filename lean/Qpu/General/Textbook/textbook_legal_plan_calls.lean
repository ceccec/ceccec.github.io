import Qpu.Claims.Extract

/-- the legal plan makes one call per claim and two more, so its calls less the claims are two, however many claims: a + b − a = b. From Mathlib's `add_tsub_cancel_left`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` (examples: legal-plan) -/
theorem textbook_legal_plan_calls (claims : Nat) : claims + 2 - claims = 2 := add_tsub_cancel_left claims 2
