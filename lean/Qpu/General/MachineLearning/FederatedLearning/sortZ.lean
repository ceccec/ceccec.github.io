import Qpu.General.Sha3.b
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- Sort integers ascending (core `mergeSort`). -/
def sortZ (l : List Int) : List Int := l.mergeSort (fun a b => decide (a ≤ b))






end Qpu.Federated
