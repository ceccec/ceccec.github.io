import Qpu.General.Ed448.encodedBytes

namespace Ed448

/-- A signature: the encoded point R beside the scalar S, a coin of halves. -/
def signatureBytes : Nat := _root_.coins * encodedBytes



end Ed448
