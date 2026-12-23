
/-- Payload tag-cache invalidation idempotence: evicting the same tag set twice via `afterChange`/`afterDelete` leaves the exact same cached entry set (`Finset.sdiff_sdiff_eq_sdiff_union`, `Finset.union_self`). -/
theorem textbook_cache_tag_invalidation_idempotent {α : Type*} [DecidableEq α] (cache evicted : Finset α) :
    (cache \ evicted) \ evicted = cache \ evicted := by
  ext x
  simp
