
namespace CnsaStress

/-- Every length lands in one of the eight shards, so the whole table runs eight ways at once. -/
theorem every_ported_length_lands_in_a_shard :
    lengths.all (fun v => _root_.shardOf v < _root_.octantShards) = true := by decide +kernel

end CnsaStress
