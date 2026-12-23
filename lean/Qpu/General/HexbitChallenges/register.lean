import Qpu.Processing.Verify.Uuid.fixedBits
import Qpu.Processing.Verify.Uuid.totalBits

namespace HexbitChallenge
open Qpu.Verify.Uuid

/-- The qubits one handle holds: its bits less the version and variant bits. -/
def register : Nat := totalBits - fixedBits


end HexbitChallenge
