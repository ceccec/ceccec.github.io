import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.Federated

/-- Utility: releasing `a + e` with `|e| ≤ b` errs by at most `b`. -/
theorem noised_utility (a e : Int) (b : Nat) (he : -(b : Int) ≤ e ∧ e ≤ b) :
    -(b : Int) ≤ (a + e) - a ∧ (a + e) - a ≤ b := by omega

end Qpu.Federated
