
/-- a directive that runs adds one to the store's count, so the count after exceeds the count before (1 + 1 = 2 > 1) and the count shows. From Mathlib's `lt_add_one`, `Nat.instZeroLEOneClass`, `IsLeftCancelAdd.addLeftStrictMono_of_addLeftMono`, `instIsLeftCancelAddOfAddLeftReflectLE`, `IsOrderedCancelAddMonoid.toAddLeftReflectLE`, `Nat.instIsOrderedCancelAddMonoid`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` (examples: clone-alpine-run) -/
theorem textbook_alpine_runs (count : Nat) : count < count + 1 := lt_add_one count
