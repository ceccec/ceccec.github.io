
/-- a directive the linter refuses adds nothing, and adding zero leaves the count as it was. From Mathlib's `add_zero` (examples: clone-alpine-eslint) -/
theorem textbook_alpine_refused (count : Nat) : count + 0 = count := add_zero count
