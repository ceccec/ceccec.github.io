import Qpu.General.Octave.c
import Qpu.Processing.QuantumGate.Gq
import Qpu.Processing.QuantumGate.M2
import Qpu.Processing.QuantumGate.M4
import Qpu.Processing.QuantumGate.MatW
import Qpu.Processing.QuantumGate.ZW

namespace QuantumGate
open HilbertSpace Operator
namespace ZW
namespace Qpu.Verify.Gate
namespace Gq
namespace M2
namespace M4

/-- Hadamard over ℤ[ω], unscaled -/
def HW : MatW := fun r c => if r = 1 ∧ c = 1 then -1 else 1



end ZW
end QuantumGate
end Gq
end M2
end M4
end Qpu.Verify.Gate
