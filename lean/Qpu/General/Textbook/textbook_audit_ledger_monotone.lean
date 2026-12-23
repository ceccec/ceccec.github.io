import Qpu.General.Lattice.n

/-- Append-only audit ledger monotonicity: recording `m` new hash-chained events never reduces total verified entry count (`Nat.le_add_right`). -/
theorem textbook_audit_ledger_monotone (n m : ℕ) :
    n ≤ n + m :=
  Nat.le_add_right n m
