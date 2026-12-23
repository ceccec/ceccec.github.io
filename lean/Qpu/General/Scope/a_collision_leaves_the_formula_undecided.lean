import Qpu.General.MlDsa.k
import Qpu.General.Scope.doubleStep
import Qpu.General.Scope.squareStep
import Qpu.General.Scope.witnessesPerHexbit
import Qpu.Physics.PhysicalConstant.value

/-- The gap has a width: a collision leaves the formula undecided, so the number carries strictly less
than the pair that produced it, and reading it back is reading what was never written. -/
theorem a_collision_leaves_the_formula_undecided :
    ∃ value < witnessesPerHexbit, ∃ k < witnessesPerHexbit, ∃ j < witnessesPerHexbit,
      squareStep k = value ∧ doubleStep j = value ∧ k ≠ j := by decide +kernel
