
/-- a requested limit clamped to [1, 100] lies within it, whatever was asked (the default 10 among them). From Mathlib's `le_max_left`, `max_le` and `min_le_right` (examples: discover-search-request, discover-search-servers) -/
theorem textbook_mcp_search_limit (x : Nat) : 1 ≤ max 1 (min x 100) ∧ max 1 (min x 100) ≤ 100 :=
  ⟨le_max_left 1 _, max_le (by decide) (min_le_right x 100)⟩
