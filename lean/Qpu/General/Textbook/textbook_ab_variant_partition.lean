import Qpu.General.MlDsa.k

/-- Static edge A/B bucket partition: reducing any subject hash `h` modulo positive variant count `k` always yields a valid bucket `< k`. -/
theorem textbook_ab_variant_partition (h k : ℕ) (hk : 0 < k) :
    h % k < k :=
  Nat.mod_lt h hk
