import Qpu.General.Meaning.two_mul_nat_choose_two
import Qpu.General.MlDsa.omega

/-- Six times the trinities of `t` things is `t * (t - 1) * (t - 2)`, for every `t`: no division. -/
theorem six_mul_nat_choose_three (t : Nat) : 6 * t.choose 3 = t * (t - 1) * (t - 2) := by
  cases t with
  | zero => rfl
  | succ m =>
    have h := Nat.add_one_mul_choose_eq m 2
    have h2 := two_mul_nat_choose_two m
    calc 6 * (m + 1).choose 3 = 2 * ((m + 1).choose 3 * 3) := by ring
      _ = 2 * ((m + 1) * m.choose 2) := by rw [← h]
      _ = (m + 1) * (2 * m.choose 2) := by ring
      _ = (m + 1) * (m * (m - 1)) := by rw [h2]
      _ = (m + 1) * (m + 1 - 1) * (m + 1 - 2) := by rw [Nat.add_sub_cancel, show m + 1 - 2 = m - 1 by omega]; ring
