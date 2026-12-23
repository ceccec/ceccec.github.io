import Qpu.General.Lattice.faces
import Qpu.General.Movie.carries
import Qpu.General.Scope.witnessesPerHexbit

/-- The primal variant: every caller carries every face. -/
theorem every_caller_carries_every_face :
    ∀ caller < witnessesPerHexbit, carries caller = faces := by decide +kernel
