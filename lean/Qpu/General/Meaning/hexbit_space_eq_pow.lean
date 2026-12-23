import Qpu.General.MlDsa.k

/-- A `k`-hexbit quantum register (`radix = 16 = 2^4`) spans `2 ^ (4 * k)` states in `O(1)` shift arithmetic
(`List.replicate_succ`, `Nat.pow_add`, `Nat.mul_succ`, `Nat.mul_comm`). -/
theorem hexbit_space_eq_pow (k : Nat) : Advantage.space (List.replicate k 16) = 2 ^ (4 * k) := by
  induction k with
  | zero => rfl
  | succ m ih =>
    rw [List.replicate_succ, Advantage.space, ih, Nat.mul_succ, Nat.pow_add, Nat.mul_comm]
