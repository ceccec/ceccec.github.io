
/-- a CVSS base score in tenths lies among the 101 values 0 to 100 exactly when it is at most 100. From Mathlib's `Finset.mem_range` (examples: attest-read) -/
theorem textbook_cvss_bounded (s : Nat) : s ∈ Finset.range 101 ↔ s ≤ 100 := by
  rw [Finset.mem_range]; exact Nat.lt_succ_iff
