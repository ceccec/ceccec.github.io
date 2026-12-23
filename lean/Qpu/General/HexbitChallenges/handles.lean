import Qpu.General.HexbitChallenges.register

namespace HexbitChallenge
open Qpu.Verify.Uuid

/-- The handles a demand of d qubits takes: the whole registers that cover it. -/
def handles (d : Nat) : Nat := (d + register - 1) / register


end HexbitChallenge
