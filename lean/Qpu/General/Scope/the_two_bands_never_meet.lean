import Qpu.General.Lattice.seed
import Qpu.General.Scope.noCall
import Qpu.General.Scope.tagged
import Qpu.General.Scope.witnessesPerHexbit

theorem the_two_bands_never_meet :
    ∀ input < witnessesPerHexbit, ∀ argument < witnessesPerHexbit,
      tagged noCall input ≠ tagged seed argument := by decide +kernel
