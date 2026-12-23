import Qpu.General.Lattice.faces
import Qpu.General.Movie.carries
import Qpu.General.Scope.witnessesPerHexbit

/-- The dual variant: no caller carries fewer, so none is refused and none is held short. -/
theorem no_caller_carries_fewer_faces :
    ∀ caller < witnessesPerHexbit, ¬ carries caller < faces := by decide +kernel
