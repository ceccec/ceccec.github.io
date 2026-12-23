import Qpu.General.Advantage.unrank
import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.i
import Qpu.Physics.Laureate.space

namespace Advantage

/-- Reading an address reduced modulo any multiple of the space gives the same variation: the digits depend on the address modulo the space alone. By Nat.mod_mul_right_div_self and Nat.mod_mul_left_mod. -/
theorem unrank_mod (sizes : List Nat) (k i : Nat) : unrank sizes (i % (k * space sizes)) = unrank sizes i := by
  cases sizes with
  | nil => rfl
  | cons s rest =>
    have hd : i % (k * (s * space rest)) / space rest % s = i / space rest % s := by
      rw [show k * (s * space rest) = space rest * (k * s) by ac_rfl, Nat.mod_mul_right_div_self, Nat.mod_mul_left_mod]
    have tl : i % (k * (s * space rest)) % space rest = i % space rest := by
      rw [show k * (s * space rest) = (k * s) * space rest by ac_rfl, Nat.mod_mul_left_mod]
    simp only [unrank, space, hd, tl]

end Advantage
