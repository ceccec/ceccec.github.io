import Qpu.General.AesGcm

namespace Qpu.Verify.Cost

/-- Collision strength in log₂: the classical birthday bound. -/
def collision (bits : Nat) : Nat := bits / 2


end Qpu.Verify.Cost
