
namespace Qpu.Physics.EquivalencePrinciple

/-- CERN ALPHA-g (*Nature* 621, 716–722, 2023) empirical antihydrogen free-fall measurement `ḡ/g = 0.75 ± 0.13 ± 0.16`
(scaled by 100): the conservative linear-sum uncertainty `13 + 16 = 29` leaves lower bound `75 - 29 = 46 > 0`
(antihydrogen falls downward) and excludes repulsive antigravity (`-100`) by `75 + 100 = 175 > 5 * 29 = 145` (> 5σ).
Proved via `Nat.zero_lt_succ` and `Nat.lt_of_sub_ne_zero`. -/
theorem cern_alpha_g_rules_out_antigravity :
    0 < 75 - (13 + 16) ∧ 5 * (13 + 16) < 75 + 100 :=
  ⟨Nat.zero_lt_succ 45, Nat.lt_of_sub_ne_zero (by decide)⟩

end Qpu.Physics.EquivalencePrinciple
