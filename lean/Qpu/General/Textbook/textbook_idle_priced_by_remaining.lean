import Qpu.Physics.HilbertSpace.i

/-- idle is priced by the lesser of the idle capacity and the work queued: min i r is never more than either, and nothing when nothing is left to do. From Mathlib's `min_le_left`, `min_le_right` and `min_eq_right` (examples: repository-idle-priced) -/
theorem textbook_idle_priced_by_remaining (i r : Nat) : min i r ≤ i ∧ min i r ≤ r ∧ (r = 0 → min i r = 0) :=
  ⟨min_le_left i r, min_le_right i r, fun h => by subst h; exact min_eq_right (Nat.zero_le i)⟩
