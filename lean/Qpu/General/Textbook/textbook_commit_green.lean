
/-- adding the red steps, zero of them, to the green and skipped changes nothing. From Mathlib's `add_zero` (examples: repository-refuse-commit) -/
theorem textbook_commit_green (green skipped : Nat) : green + skipped + 0 = green + skipped := add_zero (green + skipped)
