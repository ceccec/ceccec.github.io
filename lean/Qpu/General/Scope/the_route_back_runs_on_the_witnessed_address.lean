import Qpu.General.Lattice.coins
import Qpu.General.Scope.tagged
import Qpu.General.Scope.witnessesPerHexbit

/-- The route back the conjecture asked for, decided: the witnessed address answers which formula ran and
which input it was given, so the pair is read back whole from the address alone. -/
theorem the_route_back_runs_on_the_witnessed_address :
    ∀ formula < coins, ∀ input < witnessesPerHexbit,
      tagged formula input / witnessesPerHexbit = formula ∧ tagged formula input % witnessesPerHexbit = input := by
  decide +kernel
