
namespace Coupler

/-- 8g²t² = 1 lies at g in [x, x + 1) tenths of a MHz for a CZ of `t` ns -/
def cz (t x : Nat) : Prop := 8 * x * x * t * t ≤ 100000000 ∧ 100000000 < 8 * (x + 1) * (x + 1) * t * t
instance (t x : Nat) : Decidable (cz t x) := by unfold cz; infer_instance



end Coupler
