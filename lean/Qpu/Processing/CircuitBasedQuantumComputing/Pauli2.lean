import Qpu.General.MlDsa.k
import Qpu.Physics.HilbertSpace.GI
import Qpu.Physics.Operator
import Qpu.Physics.PhysicalConstant.scale
import Qpu.Processing.CircuitBasedQuantumComputing.Exact
import Qpu.Processing.CircuitBasedQuantumComputing.ipow
import Qpu.Processing.CircuitBasedQuantumComputing.pauli

namespace CircuitBasedQuantumComputing
open HilbertSpace Operator QuantumGate

/-- a two-qubit Pauli string: the phase `i^k` and the (x, z) bits of the high qubit 0 and the low qubit 1 -/
structure Pauli2 where
  k : Nat
  x0 : Bool
  z0 : Bool
  x1 : Bool
  z1 : Bool

instance (u : Mat) (rule : Pauli2 → Pauli2) (scale : GI) : Decidable (Exact u rule scale) := by unfold Exact; infer_instance






/-- the matrix of a Pauli string -/
def Pauli2.mat (p : Pauli2) : Mat := smul (ipow p.k) (kron 2 (pauli p.x0 p.z0) (pauli p.x1 p.z1))



end CircuitBasedQuantumComputing
