import Qpu.General.Lattice.seed
import Qpu.General.Scope.doubleStep
import Qpu.General.Scope.noCall
import Qpu.General.Scope.squareStep
import Qpu.General.Scope.tagged
import Qpu.General.Scope.witnessesPerHexbit

/-- The collision resolves on the witness and on nothing less: wherever the two formulas reach one number,
their witnessed addresses still differ, so the witness is what decides and the number never was. -/
theorem the_witness_resolves_every_collision :
    ∀ input < witnessesPerHexbit, ∀ argument < witnessesPerHexbit,
      squareStep input = doubleStep argument → tagged noCall input ≠ tagged seed argument := by decide +kernel
