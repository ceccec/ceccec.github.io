import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.eval

namespace Qpu.ProgramSynthesis
open Expr

/-- Observational equivalence: equal on every input. -/
def Equiv (e₁ e₂ : Expr) : Prop := ∀ x, eval e₁ x = eval e₂ x







end Qpu.ProgramSynthesis
