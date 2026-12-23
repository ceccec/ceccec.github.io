import Qpu.General.Movie.served

/-- when the served and the failed make the requests and none fails, every request is served. From Mathlib's `add_zero` (examples: audit-repair) -/
theorem textbook_repair_live_sla (served failed requests : Nat) (h : served + failed = requests) (h0 : failed = 0) : served = requests := by
  rw [h0, add_zero] at h; exact h
