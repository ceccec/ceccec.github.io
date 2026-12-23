import Qpu.General.AesGcm

namespace Ecdsa

/-- The bytes an integer of `bits` bits takes. -/
def orderBytes (bits : Nat) : Nat := (bits + 7) / 8

end Ecdsa
