import Qpu.General.Lattice.seed
import Qpu.General.Scope.addressBytes
import Qpu.General.Scope.folded

/-- One section folds to exactly one address, the unit the whole manifest is built from. -/
theorem one_section_folds_to_one_address : folded seed = addressBytes := by decide +kernel
