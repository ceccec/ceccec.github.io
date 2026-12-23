import Qpu.General.Lattice.seed
import Qpu.General.Movie.entangled
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Processing.QuantumProcessor.sites

/-- Another site costs its own viewers' addresses and no more: the viewers grow by a hexbit and the
movie does not grow at all. -/
theorem viewers_grow_and_the_movie_does_not :
    ∀ sites < witnessesPerHexbit, entangled (sites + seed) = entangled sites + witnessesPerHexbit := by
  decide +kernel
