import Qpu.General.AesGcm

namespace Qpu.Verify.Cost

/-- Preimage strength in log₂: the full digest width (NIST's rating, not a halved guess). -/
def preimage (bits : Nat) : Nat := bits


end Qpu.Verify.Cost
