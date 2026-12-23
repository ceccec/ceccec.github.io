import Qpu.General.MlDsa.t1Bits
import Qpu.Processing.QuantumProcessor.degree

namespace MlDsa

/-- The bytes one packed high-order polynomial takes. -/
def t1Bytes : Nat := degree * t1Bits / _root_.vertices


end MlDsa
