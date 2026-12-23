import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.Spec
import Qpu.General.MachineLearning.ProgramSynthesis.mem_prune
import Qpu.General.MachineLearning.ProgramSynthesis.propagate
import Qpu.General.MachineLearning.ProgramSynthesis.satisfies
import Qpu.General.Octave.c

namespace Qpu.ProgramSynthesis

/-- Sketch "constraint_propagation" completeness and soundness in one: the propagated domain is
exactly the candidates satisfying the whole spec. -/
theorem mem_propagate : ∀ {s : Spec} {c : List Expr} {e : Expr},
    e ∈ propagate s c ↔ e ∈ c ∧ satisfies e s
  | [], c, e => by simp [propagate, satisfies]
  | ex :: s, c, e => by
    rw [propagate, mem_propagate, mem_prune]
    simp only [satisfies, List.mem_cons]
    constructor
    · rintro ⟨⟨hc, hx⟩, hs⟩
      refine ⟨hc, fun x hx' => ?_⟩
      rcases hx' with rfl | hx'
      · exact hx
      · exact hs x hx'
    · rintro ⟨hc, h⟩
      exact ⟨⟨hc, h ex (Or.inl rfl)⟩, fun x hx => h x (Or.inr hx)⟩

end Qpu.ProgramSynthesis
