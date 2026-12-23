import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.holds_iff
import Qpu.General.MachineLearning.ProgramSynthesis.prune
import Qpu.General.Octave.c

namespace Qpu.ProgramSynthesis

theorem mem_prune {ex : Example} {c : List Expr} {e : Expr} :
    e ∈ prune ex c ↔ e ∈ c ∧ eval e ex.1 = ex.2 := by
  simp [prune, List.mem_filter, holds_iff]

end Qpu.ProgramSynthesis
