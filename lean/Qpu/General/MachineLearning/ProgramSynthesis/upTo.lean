import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MlDsa.k
import Qpu.Processing.QuantumProcessor.Layers.layer

namespace Qpu.ProgramSynthesis
open Expr

/-- All programs of size `≤ k`, listed in non-decreasing size. -/
def upTo : Nat → List Expr
  | 0 => []
  | k + 1 => upTo k ++ layer k (upTo k)







end Qpu.ProgramSynthesis
