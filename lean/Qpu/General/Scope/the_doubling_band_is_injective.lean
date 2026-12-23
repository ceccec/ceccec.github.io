import Qpu.General.Lattice.seed
import Qpu.General.Scope.tagged
import Qpu.General.Scope.witnessesPerHexbit

theorem the_doubling_band_is_injective :
    ∀ input < witnessesPerHexbit, ∀ argument < witnessesPerHexbit,
      tagged seed input = tagged seed argument → input = argument := by decide +kernel
