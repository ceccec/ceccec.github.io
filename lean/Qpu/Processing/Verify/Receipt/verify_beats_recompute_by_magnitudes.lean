import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega

namespace Qpu.Verify.Receipt

/-- Verifying one of `2 ^ n` Merkle leaves by its path takes `n` merges, one per level; recomputing the root takes
    `2 ^ n - 1`, one per internal node. Verification beats recomputation once the tree has two levels, `n < 2 ^ n - 1`
    for every `n ≥ 2`, and the gap doubles with each level (12 against 4095 at 4096 leaves). By induction on the levels
    above two, from `Nat.pow_succ` and linear arithmetic (`omega`). -/
theorem verify_beats_recompute_by_magnitudes (n : Nat) (h : 2 ≤ n) : n < 2 ^ n - 1 := by
  obtain ⟨k, rfl⟩ : ∃ k, n = k + 2 := ⟨n - 2, by omega⟩
  clear h
  induction k with
  | zero => decide
  | succ k ih =>
    show k + 2 + 1 < 2 ^ (k + 2 + 1) - 1
    rw [Nat.pow_succ]
    omega

end Qpu.Verify.Receipt
