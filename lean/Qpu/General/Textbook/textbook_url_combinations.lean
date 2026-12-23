
/-- a set of n kinds has 2^n − 1 non-empty combinations, its subsets but the empty one (four kinds of cached asset: fifteen). From Mathlib's `Finset.card_erase_of_mem`, `Finset.empty_mem_powerset` and `Finset.card_powerset` (examples: match-url-fallback) -/
theorem textbook_url_combinations {α : Type*} [DecidableEq α] (s : Finset α) : (s.powerset.erase ∅).card = 2 ^ s.card - 1 := by
  rw [Finset.card_erase_of_mem (Finset.empty_mem_powerset s), Finset.card_powerset]
