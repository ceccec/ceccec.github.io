import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.Sha2

namespace Qpu.ProgramSynthesis
open Expr

/-- A program sketch: a program with holes. -/
inductive Sketch where
  | hole : Sketch
  | lit : Nat → Sketch
  | var : Sketch
  | add : Sketch → Sketch → Sketch
  | mul : Sketch → Sketch → Sketch


end Qpu.ProgramSynthesis
