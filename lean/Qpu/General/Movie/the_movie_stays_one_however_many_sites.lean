import Qpu.General.Lattice.seed
import Qpu.General.Movie.served
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Processing.QuantumProcessor.sites

/-- Whatever the site count, the movie that was served is still one: the statement the whole file exists
to decide. -/
theorem the_movie_stays_one_however_many_sites :
    ∀ sites < witnessesPerHexbit, served = seed := by decide +kernel
