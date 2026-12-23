import Qpu.General.Sha3.b

namespace Qubit

/-- the couplers between consecutive rows: neighbours on the same bit -/
def pairsMin : List Nat → Nat
  | a :: b :: t => min a b + pairsMin (b :: t)
  | _ => 0


end Qubit
