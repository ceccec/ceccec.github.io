import Qpu.General.Lattice.seed
import Qpu.General.Movie.duplicated
import Qpu.General.Movie.served
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Processing.QuantumProcessor.sites

/-- The served movie is never above the duplicate, at any site count the register admits. -/
theorem the_served_movie_is_under_every_duplicate :
    ∀ sites < witnessesPerHexbit, seed ≤ sites → served ≤ duplicated sites := by decide +kernel
