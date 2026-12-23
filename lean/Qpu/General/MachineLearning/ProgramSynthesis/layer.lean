import Qpu.General.MachineLearning.ProgramSynthesis.Expr
import Qpu.General.MachineLearning.ProgramSynthesis.size
import Qpu.General.MlDsa.k
import Qpu.General.Sha2
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumProcessor.Layers.layer

namespace Qpu.ProgramSynthesis
open Expr

/-- All programs of size exactly `k + 1`, given `prev` = the programs of size `≤ k`. -/
def layer (k : Nat) (prev : List Expr) : List Expr :=
  (if k = 0 then [var] else []) ++ lit k ::
    prev.flatMap fun a => prev.flatMap fun b =>
      if size a + size b = k then [add a b, mul a b] else []


end Qpu.ProgramSynthesis
