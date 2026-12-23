import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.mem_propagate
import Qpu.General.MachineLearning.ProgramSynthesis.propagate
import Qpu.General.Octave.c

namespace Qpu.ProgramSynthesis

/-- More examples prune at least as much (monotone convergence of the domain). -/
theorem propagate_append_subset {s t : Spec} {c : List Expr} {e : Expr}
    (h : e ∈ propagate (s ++ t) c) : e ∈ propagate s c := by
  rw [mem_propagate] at h ⊢
  exact ⟨h.1, fun ex hex => h.2 ex (List.mem_append_left t hex)⟩

end Qpu.ProgramSynthesis
