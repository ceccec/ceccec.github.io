import Qpu.General.MlDsa.k
import Qpu.General.Thousand.mixedRadixRank
import Qpu.General.Thousand.mixedRadixUnrank

namespace Thousand

/-- For every list of positive radices `rs` and every index `k < rs.prod`, `mixedRadixRank` and
    `mixedRadixUnrank` form an exact zero-storage kernel-verified bijection. -/
theorem mixedRadix_roundtrip (rs : List Nat) (hpos : ∀ r ∈ rs, 0 < r)
    (k : Nat) (hk : k < rs.prod) :
    mixedRadixRank rs (mixedRadixUnrank rs k) = k := by
  induction rs generalizing k with
  | nil =>
    simp [List.prod_nil] at hk
    simp [mixedRadixRank, hk]
  | cons r rs ih =>
    have hr : 0 < r := hpos r (by simp)
    have hrs : ∀ x ∈ rs, 0 < x := fun x hx => hpos x (by simp [hx])
    have hdiv : k / r < rs.prod := by
      rw [List.prod_cons] at hk
      exact Nat.div_lt_of_lt_mul hk
    simp only [mixedRadixUnrank, mixedRadixRank]
    rw [ih hrs (k / r) hdiv]
    exact Nat.mod_add_div k r

end Thousand
