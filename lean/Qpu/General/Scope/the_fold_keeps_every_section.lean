import Qpu.General.Scope.addressBytes
import Qpu.General.Scope.folded
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Physics.Codata.sections

/-- The fold removes no witness: the section count is read back from the manifest's own width, so every
section the manifest references is still there to be decided and none was dropped in the compression. -/
theorem the_fold_keeps_every_section :
    ∀ sections < witnessesPerHexbit, folded sections / addressBytes = sections := by decide +kernel
