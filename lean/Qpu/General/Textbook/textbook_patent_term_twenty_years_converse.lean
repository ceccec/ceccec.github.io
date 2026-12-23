
/-- the converse of textbook_patent_term_twenty_years, proved. From Mathlib's `lt_add_iff_pos_right`, `IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `contravariant_lt_of_covariant_le` (examples: ) -/
@[reflection] theorem textbook_patent_term_twenty_years_converse (f term : Nat) : (f < f + term) → (0 < term) :=
  fun hc => (lt_add_iff_pos_right f).mp hc
