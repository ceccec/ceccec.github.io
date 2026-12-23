
/-- correction and handling are each other's fallback: the swap is an involution, applied twice it is the identity, so the fallback terminates. From Mathlib's `Bool.involutive_not` (examples: audit-fallbacks) -/
theorem textbook_fallback_involution : Function.Involutive not := Bool.involutive_not
