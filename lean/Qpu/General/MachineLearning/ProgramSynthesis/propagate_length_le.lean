import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.propagate
import Qpu.General.MachineLearning.ProgramSynthesis.prune
import Qpu.General.MachineLearning.ProgramSynthesis.prune_length_le
import Qpu.General.Octave.c

namespace Qpu.ProgramSynthesis

/-- Sketch "inductive_synthesis_converges" / "constraint_propagation_reduces": propagation of
any number of examples never grows the candidate domain. -/
theorem propagate_length_le : ∀ (s : Spec) (c : List Expr), (propagate s c).length ≤ c.length
  | [], _ => Nat.le_refl _
  | ex :: s, c => Nat.le_trans (propagate_length_le s (prune ex c)) (prune_length_le ex c)

end Qpu.ProgramSynthesis
