import Qpu.General.Sha2

namespace Qpu.ProgramSynthesis
open Expr

/-- The toy language: constants, one input variable, addition and multiplication. -/
inductive Expr where
  | lit : Nat → Expr
  | var : Expr
  | add : Expr → Expr → Expr
  | mul : Expr → Expr → Expr
  deriving DecidableEq, Repr


end Qpu.ProgramSynthesis
