import Qpu.General.Combinatorics.factorial
import Qpu.General.Thousand.bound
import Qpu.General.Thousand.examplesBelow

namespace Thousand

theorem factorial_examples_below :
    factorial (examplesBelow ⟨"Combinatorics", "factorial", factorial⟩) ≥ bound ∧
    factorial (examplesBelow ⟨"Combinatorics", "factorial", factorial⟩ - 1) < bound := by decide +kernel

end Thousand
