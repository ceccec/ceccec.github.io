import Qpu.Physics.HilbertSpace.i

/-- scheduling the remaining work into the idle capacity leaves only the work beyond it: r − min(r, i) = r − i, truncated at zero. From Mathlib's `min_comm`, `tsub_min`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: repository-idle-scheduled) -/
theorem textbook_idle_scheduled_clears (i r : ℕ) : r - min i r = r - i := by
  rw [min_comm, tsub_min]
