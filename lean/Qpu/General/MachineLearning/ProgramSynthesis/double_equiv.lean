import Qpu.General.MachineLearning.ProgramSynthesis.Equiv
import Qpu.General.MlDsa.omega
import Qpu.General.Sha2

namespace Qpu.ProgramSynthesis

/-- Labelled worked example: `x + x` and `2 * x` are observationally equivalent. -/
theorem double_equiv : Equiv (add var var) (mul (lit 2) var) := fun x => by
  show x + x = 2 * x
  omega

end Qpu.ProgramSynthesis
