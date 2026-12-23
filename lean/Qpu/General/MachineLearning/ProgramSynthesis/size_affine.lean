import Qpu.General.MachineLearning.ProgramSynthesis.affine
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis

theorem size_affine (a b : Nat) : size (affine a b) = a + b + 5 := by
  simp only [affine, size]
  omega

end Qpu.ProgramSynthesis
