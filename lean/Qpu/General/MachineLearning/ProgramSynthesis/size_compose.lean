import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.Sha2
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis

/-- Sketch "bottom_up_composition": the size of a composed program is the sum of its parts
plus one, for both constructors. -/
theorem size_compose (a b : Expr) :
    size (add a b) = size a + size b + 1 ∧ size (mul a b) = size a + size b + 1 :=
  ⟨rfl, rfl⟩

end Qpu.ProgramSynthesis
