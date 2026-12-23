import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.prune
import Qpu.General.Octave.c

namespace Qpu.ProgramSynthesis

/-- Sketch "constraint_propagation_reduces": one propagation step never grows the domain. -/
theorem prune_length_le (ex : Example) (c : List Expr) : (prune ex c).length ≤ c.length :=
  List.length_filter_le _ _

end Qpu.ProgramSynthesis
