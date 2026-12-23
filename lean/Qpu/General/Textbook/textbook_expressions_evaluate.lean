import Qpu.Information.Qubit.held

/-- every textbook expression is a tool: when the held statements are the closed ones, none disagrees, the closed less the held being none. From Mathlib's `tsub_self`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: textbook-expressions, textbook-prose) -/
theorem textbook_expressions_evaluate (closed held : ℕ) (h : held = closed) : closed - held = 0 := by
  rw [h, tsub_self]
