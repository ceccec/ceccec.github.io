import Qpu.General.Lattice.seed
import Qpu.General.MlDsa.k
import Qpu.General.Scope.witnessesPerHexbit

/-- The step forward and the step back that cancels it, decided rather than cited: `textbook_double_torus`
over the span the register admits. -/
theorem the_torus_steps_and_the_step_back_cancels :
    ∀ k < witnessesPerHexbit, k < k + seed ∧ k + seed - seed = k := by decide +kernel
