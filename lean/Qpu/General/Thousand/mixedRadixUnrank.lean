import Qpu.General.MlDsa.k

namespace Thousand

/-- O(1) mixed-radix unranking from linear product index `k` across prime-power radices `rs`. -/
def mixedRadixUnrank : List Nat → Nat → List Nat
  | [], _ => []
  | r :: rs, k => (k % r) :: mixedRadixUnrank rs (k / r)


end Thousand
