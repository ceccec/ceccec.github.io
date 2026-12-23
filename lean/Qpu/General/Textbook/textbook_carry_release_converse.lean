
/-- the converse of textbook_carry_release, proved. From Mathlib's `add_left_cancel`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid` and `add_zero` (examples: repository-workflow) -/
@[reflection] theorem textbook_carry_release_converse (version carried : Nat) : (version + 1 + carried = version + 1) → (carried = 0) :=
  fun hc => add_left_cancel (hc.trans (add_zero (version + 1)).symm)
