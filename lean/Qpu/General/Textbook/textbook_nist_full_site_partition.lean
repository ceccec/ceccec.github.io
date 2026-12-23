
/-- Sitemap shard partition completeness: adding tail URLs from the final sitemap shard never reduces full-site coverage (`Nat.le_add_right`). -/
theorem textbook_nist_full_site_partition (shards perShard tail : ℕ) :
    shards * perShard ≤ shards * perShard + tail :=
  Nat.le_add_right (shards * perShard) tail
