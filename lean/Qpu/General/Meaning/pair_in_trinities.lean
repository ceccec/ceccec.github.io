import Qpu.General.Meaning.six_mul_nat_choose_three
import Qpu.General.Meaning.two_mul_nat_choose_two
import Qpu.General.MlDsa.omega

/-- Every pair lies in the trinities it forms with each other member: among `t` members a pair is in `t - 2` trinities,
so three times the trinities are the pairs times `t - 2`. No pair is left out and none is used more than another. -/
theorem pair_in_trinities (t : Nat) : 3 * t.choose 3 = (t - 2) * t.choose 2 := by
  have h3 := six_mul_nat_choose_three t
  have h2 := two_mul_nat_choose_two t
  have h : 2 * (3 * t.choose 3) = 2 * ((t - 2) * t.choose 2) := by
    calc 2 * (3 * t.choose 3) = 6 * t.choose 3 := by omega
      _ = t * (t - 1) * (t - 2) := h3
      _ = (t - 2) * (t * (t - 1)) := Nat.mul_comm _ _
      _ = (t - 2) * (2 * t.choose 2) := by rw [h2]
      _ = 2 * ((t - 2) * t.choose 2) := Nat.mul_left_comm _ _ _
  exact Nat.eq_of_mul_eq_mul_left (by decide) h
