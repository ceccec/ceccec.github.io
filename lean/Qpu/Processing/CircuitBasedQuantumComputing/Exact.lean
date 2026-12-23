import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.GI
import Qpu.Physics.Operator
import Qpu.Physics.PhysicalConstant.scale
import Qpu.Processing.CircuitBasedQuantumComputing.Pauli2

namespace CircuitBasedQuantumComputing
open HilbertSpace Operator QuantumGate

/-- the gate `u` conjugating the string `p` equals `scale` times the string the rule gives -/
def Exact (u : Mat) (rule : Pauli2 → Pauli2) (scale : GI) : Prop :=
  ∀ k, k < 4 → ∀ x0 z0 x1 z1 : Bool, Same 4 (mm 4 (mm 4 u (Pauli2.mat ⟨k, x0, z0, x1, z1⟩)) (dag u)) (smul scale (rule ⟨k, x0, z0, x1, z1⟩).mat)

end CircuitBasedQuantumComputing
