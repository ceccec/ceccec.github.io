import Qpu.General.Lattice.seed
import Qpu.General.Scope.idle
import Qpu.General.Scope.witnessesPerHexbit

theorem a_partial_hexbit_leaves_an_idle_gap : idle (witnessesPerHexbit - seed) = seed := by decide +kernel
