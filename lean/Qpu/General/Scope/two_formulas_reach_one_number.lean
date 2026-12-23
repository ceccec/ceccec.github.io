import Qpu.General.MlDsa.k
import Qpu.General.Scope.doubleStep
import Qpu.General.Scope.squareStep
import Qpu.General.Scope.witnessesPerHexbit

/-- Two different formulas reach one number: the forward map of the register collides. Decided over
every step a hexbit can hold, where four squared and eight doubled are the same sixteen. -/
theorem two_formulas_reach_one_number :
    ∃ k < witnessesPerHexbit, ∃ j < witnessesPerHexbit,
      k ≠ j ∧ squareStep k = doubleStep j := by decide +kernel
