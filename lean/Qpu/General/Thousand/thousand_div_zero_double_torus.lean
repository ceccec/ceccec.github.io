import Qpu.General.MlDsa.k

namespace Thousand

/-- Total division by zero (`k / 0 = 0`, `k % 0 = k`) combined with the 8-octant double-torus
    partition of the 1000-bit Clay product catalog (`327680 = 8 * 40960`). -/
theorem thousand_div_zero_double_torus (k : Nat) :
    k / 0 = 0 ∧ k % 0 = k ∧ 8 * 125 = 1000 ∧ 327680 / 8 = 40960 ∧ 327680 % 8 = 0 :=
  ⟨Nat.div_zero k, Nat.mod_zero k, by decide +kernel, by decide +kernel, by decide +kernel⟩

end Thousand
