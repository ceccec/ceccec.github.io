import Qpu.General.Sha3.rate

/-- a Cloudflare meter priced as max(0, used − included) × rate costs nothing within its allowance: (used − included) · rate = 0 when used ≤ included (the 9 150 000 sampled log events inside the 20 million, so the logs meter is zero). From Mathlib's `tsub_eq_zero_of_le`, `MulZeroClass.zero_mul`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: apis-cost-lead-run, apis-cost-sampled, apis-zone-counts) -/
theorem textbook_cloudflare_cost_gate (used included rate : ℕ) (h : used ≤ included) : (used - included) * rate = 0 := by
  rw [tsub_eq_zero_of_le h, zero_mul]
