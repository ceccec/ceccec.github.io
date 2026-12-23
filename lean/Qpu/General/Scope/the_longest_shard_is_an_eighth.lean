import Qpu.General.Lattice.seed
import Qpu.General.Lattice.vertices
import Qpu.General.Scope.octantShards
import Qpu.General.Scope.witnessesPerHexbit

/-- The speed the split buys: the longest shard is an eighth of the whole, with nothing left over. -/
theorem the_longest_shard_is_an_eighth :
    witnessesPerHexbit / octantShards = vertices ∧ witnessesPerHexbit % octantShards = seed - seed := by
  decide +kernel
