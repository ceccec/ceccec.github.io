
/-- the converse of textbook_margin_makes_price, proved. From Mathlib's `tsub_add_cancel_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: stripe-margins) -/
@[reflection] theorem textbook_margin_makes_price_converse (price cost : Nat) : (price - cost + cost = price) → (cost ≤ price) :=
  fun hc => tsub_add_cancel_iff_le.mp hc
