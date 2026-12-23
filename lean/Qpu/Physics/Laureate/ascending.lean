import Qpu.General.Sha3.b

namespace Laureate

/-- strictly ascending, decided by one comparison per step -/
def ascending : List Nat → Bool
  | [] => true
  | [_] => true
  | a :: b :: rest => decide (a < b) && ascending (b :: rest)


end Laureate
