import Qpu.General.Advantage.rank
import Qpu.General.Advantage.unrank
import Qpu.Physics.HilbertSpace.i
import Qpu.Physics.Laureate.space

namespace Advantage

/-- The address is recovered exactly: the digits of the variation at `i` rank back to `i`, for every address in the space. -/
theorem rank_unrank (sizes : List Nat) (i : Nat) (h : i < space sizes) : rank sizes (unrank sizes i) = i := by
  induction sizes generalizing i with
  | nil =>
    have : i = 0 := by simp [space] at h; exact h
    subst this
    rfl
  | cons s rest ih =>
    have hpos : 0 < space rest := by
      cases Nat.eq_zero_or_pos (space rest) with
      | inl z => simp [space, z] at h
      | inr p => exact p
    have hdiv : i / space rest < s := by
      apply Nat.div_lt_of_lt_mul
      rw [Nat.mul_comm]
      exact h
    simp only [unrank, rank]
    rw [Nat.mod_eq_of_lt hdiv, ih (i % space rest) (Nat.mod_lt i hpos)]
    exact Nat.div_add_mod' i (space rest)

end Advantage
