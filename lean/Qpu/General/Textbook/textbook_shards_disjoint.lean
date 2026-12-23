import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.i

/-- an item belongs to one shard only: the shards {k | k mod n = i} are the fibres of one function, pairwise disjoint. From Mathlib's `pairwise_disjoint_fiber` (examples: shard-share, audit-shard) -/
theorem textbook_shards_disjoint (n : Nat) :
    Pairwise (Function.onFun Disjoint fun i : Nat => (fun k : Nat => k % n) ⁻¹' {i}) :=
  pairwise_disjoint_fiber _
