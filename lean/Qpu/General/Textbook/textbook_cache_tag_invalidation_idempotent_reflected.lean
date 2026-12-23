import Qpu.General.Textbook.textbook_cache_tag_invalidation_idempotent

/-- textbook_cache_tag_invalidation_idempotent reflected by its shape -/
@[reflection] theorem textbook_cache_tag_invalidation_idempotent_reflected {α : Type*} [DecidableEq α] (cache evicted : Finset α) :
    cache \ evicted = (cache \ evicted) \ evicted :=
  (textbook_cache_tag_invalidation_idempotent cache evicted).symm
