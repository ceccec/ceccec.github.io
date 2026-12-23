import Qpu.General.Scope.octantShards
import Qpu.General.Scope.shardOf
import Qpu.General.Scope.witnessesPerHexbit

/-- Every job lands in one of the shards and none falls outside them. -/
theorem every_job_lands_in_one_shard :
    ∀ job < witnessesPerHexbit, shardOf job < octantShards := by decide +kernel
