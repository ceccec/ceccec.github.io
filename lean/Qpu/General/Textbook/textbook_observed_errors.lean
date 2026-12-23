
/-- at most one error per thousand requests means the errors never outnumber the requests: errors ≤ errors · 1000 ≤ requests. From Mathlib's `le_trans` (examples: repository-predeploy) -/
theorem textbook_observed_errors (errors requests : Nat) (h : errors * 1000 ≤ requests) : errors ≤ requests :=
  le_trans (Nat.le_mul_of_pos_right errors (by decide)) h
