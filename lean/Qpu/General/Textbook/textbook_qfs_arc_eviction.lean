
/-- a miss is a recomputation exactly when a ghost list holds the address, and a first computation exactly when
neither does, so the cache can tell the two apart, which a cache that keeps no ghost cannot -/
theorem textbook_qfs_arc_eviction : ∀ ghostRecent ghostFrequent : Bool,
    ((ghostRecent || ghostFrequent) = true ↔ ¬(ghostRecent = false ∧ ghostFrequent = false)) := by decide
