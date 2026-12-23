
/-- Twice the pairs of `t` things is `t * (t - 1)`, for every `t`: no division. -/
theorem two_mul_nat_choose_two (t : Nat) : 2 * t.choose 2 = t * (t - 1) := by
  cases t with
  | zero => rfl
  | succ m =>
    have h := Nat.add_one_mul_choose_eq m 1
    rw [Nat.choose_one_right] at h
    rw [Nat.add_sub_cancel, Nat.mul_comm 2, ← h]
