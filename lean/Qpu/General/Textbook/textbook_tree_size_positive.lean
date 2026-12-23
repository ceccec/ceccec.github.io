import Qpu.General.Lattice.n

/-- RFC 6962 §2.1: a Merkle tree over n > 1 leaves has depth ⌈log₂ n⌉, the least d with n ≤ 2^d: 2^(d − 1) < n ≤ 2^d (three leaves: depth 2, one hash per level). From Mathlib's `Nat.pow_pred_clog_lt_self` and `Nat.le_pow_clog` (examples: seal-merkle) -/
theorem textbook_tree_size_positive (n : Nat) (h : 1 < n) : 2 ^ (Nat.clog 2 n).pred < n ∧ n ≤ 2 ^ Nat.clog 2 n :=
  ⟨Nat.pow_pred_clog_lt_self (by decide) h, Nat.le_pow_clog (by decide) n⟩
