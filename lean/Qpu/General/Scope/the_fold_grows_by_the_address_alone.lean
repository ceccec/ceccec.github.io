import Qpu.General.Lattice.seed
import Qpu.General.Scope.addressBytes
import Qpu.General.Scope.folded
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Physics.Codata.sections

/-- The manifest grows by one address for one more section and by nothing else, so the fold's cost is
linear in the count and independent of the weight. -/
theorem the_fold_grows_by_the_address_alone :
    ∀ sections < witnessesPerHexbit, folded (sections + seed) = folded sections + addressBytes := by
  decide +kernel
