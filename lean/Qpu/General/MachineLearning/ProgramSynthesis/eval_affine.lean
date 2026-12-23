import Qpu.General.MachineLearning.ProgramSynthesis.affine
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis

theorem eval_affine (a b x : Nat) : eval (affine a b) x = a * x + b := rfl

end Qpu.ProgramSynthesis
