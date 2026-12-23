import Qpu.General.MlDsa.k

namespace Thousand

/-- Every catalog index `k` decomposes uniquely across the 8 double-torus octants (`N0..N3, S0..S3`). -/
theorem double_torus_octant_div_mod (k : Nat) :
    8 * (k / 8) + k % 8 = k ∧ k % 8 < 8 :=
  ⟨Nat.div_add_mod k 8, Nat.mod_lt k (by decide +kernel)⟩

end Thousand
