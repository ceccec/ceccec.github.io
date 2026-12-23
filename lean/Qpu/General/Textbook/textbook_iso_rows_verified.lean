
/-- a standard is verified only when every row asked is verified: no row left unverified with verified ≤ asked forces verified = asked. From Mathlib's `tsub_eq_zero_iff_le`, `le_antisymm`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: standards-iso-online, standards-iso-page, standards-iso-joined) -/
theorem textbook_iso_rows_verified (asked verified : ℕ) (h : verified ≤ asked) : asked - verified = 0 → verified = asked :=
  fun h0 => le_antisymm h (tsub_eq_zero_iff_le.mp h0)
