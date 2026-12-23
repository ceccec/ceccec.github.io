import Qpu.General.Scope.octantShards
import Qpu.General.Scope.shardOf
import Qpu.General.Scope.witnessesPerHexbit

/-- No two shards share a job: the shard a job names is the only one that holds it, which holds by what
the shard map is rather than by any sweep. -/
theorem two_shards_never_share_a_job :
    ∀ job < witnessesPerHexbit, ∀ other < octantShards,
      shardOf job = other → other = job % octantShards := by decide +kernel
