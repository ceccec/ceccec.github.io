import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k

/-- the shard of item k among n shards is k mod n, a residue in ZMod n and so one of the n shards: every item is shared. From Mathlib's `ZMod.val_natCast`, `ZMod.val_lt` (examples: shard-share, audit-shard) -/
theorem textbook_shards_cover (n : Nat) [NeZero n] (k : Nat) : (k : ZMod n).val = k % n ∧ (k : ZMod n).val < n :=
  ⟨ZMod.val_natCast n k, ZMod.val_lt _⟩
