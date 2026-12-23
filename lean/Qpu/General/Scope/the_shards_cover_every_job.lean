import Qpu.General.Scope.octantShards
import Qpu.General.Scope.shardOf
import Qpu.General.Scope.witnessesPerHexbit

/-- The shards cover every job exactly once: the shard and the trip back reassemble it. -/
theorem the_shards_cover_every_job :
    ∀ job < witnessesPerHexbit, octantShards * (job / octantShards) + shardOf job = job := by
  decide +kernel
