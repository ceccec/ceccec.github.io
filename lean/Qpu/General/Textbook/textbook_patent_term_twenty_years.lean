
/-- a term of positive length from filing ends after the filing (twenty years a case), so a grant within the term precedes its end. From Mathlib's `lt_add_of_pos_right`, `IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` (examples: none yet) -/
theorem textbook_patent_term_twenty_years (f term : Nat) (h : 0 < term) : f < f + term := lt_add_of_pos_right f h
