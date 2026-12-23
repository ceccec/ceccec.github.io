
/-- Payload v3 database indexing: an index lookup scans at most the cardinality of the indexed intersection within the collection, never exceeding the full collection size (`Finset.card_le_card`, `Finset.inter_subset_right`). -/
theorem textbook_payload_index_bound {α : Type*} [DecidableEq α] (indexed docs : Finset α) :
    (indexed ∩ docs).card ≤ docs.card :=
  Finset.card_le_card Finset.inter_subset_right
