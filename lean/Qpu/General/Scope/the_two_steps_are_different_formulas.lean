import Qpu.General.MlDsa.k
import Qpu.General.Scope.doubleStep
import Qpu.General.Scope.squareStep
import Qpu.General.Scope.witnessesPerHexbit

/-- The two steps disagree somewhere, so they are two formulas and not one written twice. -/
theorem the_two_steps_are_different_formulas :
    ∃ k < witnessesPerHexbit, squareStep k ≠ doubleStep k := by decide +kernel
