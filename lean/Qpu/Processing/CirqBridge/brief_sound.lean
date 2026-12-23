
namespace CirqBridge

/-- The verdict: the lines a run's record holds that pass the filter, deduplicated, are each held once, each held by the record,
and each one the filter keeps. From Mathlib's `List.nodup_dedup` and `List.mem_dedup`. -/
theorem brief_sound {α : Type*} [DecidableEq α] (record : List α) (p : α → Bool) :
    ((record.filter p).dedup).Nodup ∧ ∀ x ∈ (record.filter p).dedup, x ∈ record ∧ p x = true := by
  refine ⟨List.nodup_dedup _, fun x hx => ?_⟩
  rw [List.mem_dedup, List.mem_filter] at hx
  exact hx

end CirqBridge
