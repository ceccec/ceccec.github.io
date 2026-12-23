import Qpu.General.MachineLearning.ProgramSynthesis.Example
import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.prune
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.Octave.c

namespace Qpu.ProgramSynthesis

/-- Constraint propagation never removes a program satisfying the spec. -/
theorem prune_keeps {ex : Example} {s : Spec} {c : List Expr} {e : Expr}
    (hs : satisfies e s) (hex : ex ∈ s) (hc : e ∈ c) : e ∈ prune ex c :=
  mem_prune.mpr ⟨hc, hs ex hex⟩

end Qpu.ProgramSynthesis
