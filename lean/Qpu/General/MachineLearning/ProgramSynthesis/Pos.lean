import Qpu.General.MachineLearning.ProgramSynthesis.Expr

namespace Qpu.ProgramSynthesis
open Expr

/-- A position in a program tree. -/
inductive Pos where
  | here : Pos
  | left : Pos → Pos
  | right : Pos → Pos


end Qpu.ProgramSynthesis
