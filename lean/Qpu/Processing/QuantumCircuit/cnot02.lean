import Qpu.General.Octave.c
import Qpu.Physics.Operator

namespace QuantumCircuit
open HilbertSpace Operator QuantumGate Qubit QuantumProcessor

/-- CNOT from qubit 0 to qubit 2 of three (qubit 0 the high bit): the low bit flips when the high bit is set -/
def cnot02 : Mat := perm fun c => if c ≥ 4 then c ^^^ 1 else c

end QuantumCircuit
