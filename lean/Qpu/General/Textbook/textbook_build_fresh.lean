
/-- a deploy carries a bundle no older than its sources: with truncated subtraction (ℕ among its models), when the last source change is at or before the build, the age since it and the source time make the build time, (b − s) + s = b. From Mathlib's `tsub_add_cancel_of_le` (examples: repository-predeploy) -/
theorem textbook_build_fresh {α : Type*} [AddCommSemigroup α] [PartialOrder α] [ExistsAddOfLE α] [AddLeftMono α]
    [Sub α] [OrderedSub α] (built source : α) (h : source ≤ built) : built - source + source = built :=
  tsub_add_cancel_of_le h
