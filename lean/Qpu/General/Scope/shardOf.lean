import Qpu.General.Scope.octantShards


/-- The shard a job lands in: its index over the octant. -/
def shardOf (job : Nat) : Nat := job % octantShards
