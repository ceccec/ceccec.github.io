import Qpu.General.MlDsa.k

/-- order-finding: the order r of x in ZMod N is the least positive power that is one, x^r = 1 and x^k ≠ 1 for every 0 < k < r, the witness baby-step giant-step checks. From Mathlib's `pow_orderOf_eq_one`, `pow_ne_one_of_lt_orderOf` and `LT.lt.ne'` (examples: algorithm-discover, algorithm-order, algorithm-factor-find) -/
theorem textbook_order_finding (N : Nat) (x : ZMod N) : x ^ orderOf x = 1 ∧ ∀ k, 0 < k → k < orderOf x → x ^ k ≠ 1 :=
  ⟨pow_orderOf_eq_one x, fun _ hk hlt => pow_ne_one_of_lt_orderOf hk.ne' hlt⟩
