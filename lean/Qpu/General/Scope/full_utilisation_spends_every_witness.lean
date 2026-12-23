import Qpu.General.Lattice.n
import Qpu.General.Scope.idle
import Qpu.General.Scope.witnessesPerHexbit

theorem full_utilisation_spends_every_witness : idle witnessesPerHexbit = n - n := by decide +kernel
