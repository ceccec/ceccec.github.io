import Qpu.General.Lattice.coins
import Qpu.General.Scope.tagged
import Qpu.General.Scope.witnessedSpan
import Qpu.General.Scope.witnessesPerHexbit

/-- Every witnessed address of this register lands inside the span, so the pair costs a bounded width and
not an unbounded one. -/
theorem the_witnessed_address_lands_in_the_span :
    ∀ formula < coins, ∀ input < witnessesPerHexbit, tagged formula input < witnessedSpan := by decide +kernel
