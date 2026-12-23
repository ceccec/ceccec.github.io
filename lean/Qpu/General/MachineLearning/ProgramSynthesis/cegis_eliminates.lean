import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.prune
import Qpu.General.Octave.c

namespace Qpu.ProgramSynthesis

/-- Sketch "cegis_refinement" (second half): adding the counterexample eliminates the
candidate from the domain. -/
theorem cegis_eliminates {e : Expr} {ex : Example} {c : List Expr} (hne : eval e ex.1 ≠ ex.2) :
    e ∉ prune ex c :=
  fun h => hne (mem_prune.mp h).2

end Qpu.ProgramSynthesis
