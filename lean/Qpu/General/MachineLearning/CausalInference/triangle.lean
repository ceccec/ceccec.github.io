import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.CausalInference.Scm
import Qpu.Processing.QuantumProcessor.Layers.edges

namespace Qpu.CausalInference

def triangle : Scm :=
  { vars := n
    edges := [(0, 1), (0, 2), (1, 2)]
    mech := fun v ps noise =>
      match v with
      | 0 => noise
      | 1 => ps.headD 0
      | _ => ps.foldl (· + ·) 0 }




end Qpu.CausalInference
