import Qpu.General.Lattice.seed
import Qpu.General.Movie.entangled
import Qpu.General.Scope.witnessesPerHexbit

theorem a_site_entangles_a_hexbit_of_viewers : entangled seed = witnessesPerHexbit := by decide +kernel
