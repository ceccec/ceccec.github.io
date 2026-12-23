import Qpu.General.Lattice.n

/-- verifying the repo by its content address is one check while recomputing re-runs all n facts, so for any tree of at least two facts, 1 + 1 ≤ n means 1 < n. From Mathlib's `Order.add_one_le_iff` and `Nat.instNoMaxOrder` (examples: legal-court-repo-audit) -/
theorem textbook_court_audits_repo (n : ℕ) (h : 2 ≤ n) : 1 < n := Order.add_one_le_iff.mp h
