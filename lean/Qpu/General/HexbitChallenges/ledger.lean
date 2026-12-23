import Qpu.General.HexbitChallenges.handles

namespace HexbitChallenge
open Qpu.Verify.Uuid

/-- The ledger: one line per challenge, each the handles that challenge alone takes. -/
def ledger : List Nat := demands.map handles





end HexbitChallenge
