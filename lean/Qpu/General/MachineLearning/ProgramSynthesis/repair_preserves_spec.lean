import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Pos
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.eval
import Qpu.General.MachineLearning.ProgramSynthesis.repair_preserves
import Qpu.General.MachineLearning.ProgramSynthesis.replace
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies

namespace Qpu.ProgramSynthesis

/-- The whole-spec form: tests unaffected by the patch keep passing. -/
theorem repair_preserves_spec {e : Expr} {p : Pos} {old new : Expr} {s : Spec}
    (hget : get? e p = some old) (hs : satisfies e s)
    (hagree : ∀ ex ∈ s, eval new ex.1 = eval old ex.1) : satisfies (replace e p new) s :=
  fun ex hex => repair_preserves hget (hs ex hex) (hagree ex hex)

end Qpu.ProgramSynthesis
