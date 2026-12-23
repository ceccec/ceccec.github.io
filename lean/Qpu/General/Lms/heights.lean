import Qpu.General.Lattice.seed
import Qpu.General.MlDsa.k
import Qpu.General.Sha2

namespace Lms

/-- The tree heights SP 800-208 admits (§4). -/
def heights : List Nat := (List.range step).map (fun k => step * (k + seed))

end Lms
